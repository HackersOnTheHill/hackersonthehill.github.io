# Checks the site each time it is built. If it finds a mistake, the build stops
# and the live site stays as it was. Each message says which file to fix.

require "yaml"
require "date"
require "cgi"

module SiteCheck
  # Lists the mistakes, then stops the build.
  def self.stop_if(site, problems)
    return if problems.empty?

    list = problems.uniq.map { |problem| "  * #{problem}" }.join("\n")
    $stderr.puts "\nTHE SITE WAS NOT PUBLISHED. Please fix:\n\n#{list}\n\n"
    $stderr.flush
    # Stop straight away, so the list isn't buried under technical messages.
    # When someone is previewing on their own computer, keep the preview running.
    exit!(1) unless site.config["watch"]
    raise "Mistakes found. See the list above."
  end

  # The settings between the two "---" lines at the top of a page.
  def self.check_settings(site)
    pages = Dir.glob("**/*.{md,html,xml}", :base => site.source).reject { |f| f.start_with?("_site/", "docs/", "assets/", "vendor/") }
    pages += Dir.glob("_templates/*.md", :base => site.source)
    data = Dir.glob("_data/**/*.yml", :base => site.source)
    problems = pages.filter_map do |file|
      text = File.read(File.join(site.source, file), :encoding => "bom|utf-8")
      next unless text.start_with?("---")

      top = text[/\A---[ \t]*\r?\n(.*?)^---[ \t]*\r?$/m, 1]
      top ? yaml_problem(file, top, 1) : "#{file}: the settings at the top need a line with only --- after them"
    end
    problems + data.filter_map { |file| yaml_problem(file, File.read(File.join(site.source, file), :encoding => "bom|utf-8"), 0) }
  end

  def self.yaml_problem(file, text, lines_above)
    YAML.safe_load(text, :permitted_classes => [Date, Time], :aliases => true)
    nil
  rescue Psych::SyntaxError => e
    row = [e.line - 1, text.lines.size - 1].min
    "#{file}, on or just above line #{row + 1 + lines_above}: there's a typing slip here: #{text.lines[row].to_s.strip}\n" \
      "    Each line needs a name, a colon and a space, like  title: Hackers in the House\n" \
      "    If the words after the name contain a colon or quote marks, put \"double quotes\" around all of them."
  rescue Psych::DisallowedClass, Date::Error
    "#{file}: there's a date or value at the top that can't be read"
  end

  def self.check_events(site)
    problems = []
    places = site.pages.select { |page| page.data["layout"] == "series" }.map(&:url)
    # A country that only holds other places, such as /us/, has no city or events of its own.
    countries = places.select { |url| places.any? { |other| other != url && other.start_with?(url) } }
    site.pages.each do |page|
      layout = page.data["layout"]
      if layout && layout != "none" && !site.layouts.key?(layout)
        problems << "#{page.path}: there's no layout called '#{layout}'. For an event, use  layout: event"
      end
      if %w(event series).include?(layout)
        %w(title summary).each { |name| problems << "#{page.path}: add a '#{name}:' line at the top" if page.data[name].to_s.strip.empty? }
      end
      if layout == "series"
        needed = countries.include?(page.url) ? %w(place logo) : %w(place city logo)
        needed.each { |name| problems << "#{page.path}: add a '#{name}:' line at the top" if page.data[name].to_s.strip.empty? }
      end
      problems << "#{page.path}: add an 'event_title:' line at the top" if layout == "archive" && page.data["event_title"].to_s.strip.empty?
      next unless %w(event archive).include?(layout)

      home = page.url.sub(%r{[^/]+/\z}, "")
      problems << "#{page.path}: events go inside a folder for their place, such as uk/2027/index.md or us/dc/2027/index.md" unless (places - countries).include?(home)
      first = page.data["date"]
      last = page.data["end_date"]
      problems << "#{page.path}: add the date at the top, year first, like  date: 2027-01-31" unless first.respond_to?(:strftime)
      problems << "#{page.path}: write the end date year first, like  end_date: 2027-02-01" if last && !last.respond_to?(:strftime)
      problems << "#{page.path}: the end date is before the start date" if first.respond_to?(:strftime) && last.respond_to?(:strftime) && last.to_date < first.to_date
    end
    # An event page with no settings at the top would vanish without a word.
    places.each do |place|
      Dir.glob("#{place.delete_prefix("/")}**/*.{md,markdown}", :base => site.source).each do |file|
        next if site.pages.any? { |page| page.path == file } || File.read(File.join(site.source, file)).match?(/^published:\s*false/)

        problems << "#{file}: this page is missing its settings. Copy the top part from _templates/event.md"
      end
    end
    problems
  end

  # Every link, image and redirect that points inside this site.
  def self.check_links(site)
    exists = lambda do |path|
      target = File.join(site.dest, path)
      File.file?(target) || File.file?(File.join(target, "index.html"))
    end
    rules = File.join(site.source, "_redirects")
    redirects = File.file?(rules) ? File.readlines(rules).map(&:split).reject { |parts| parts.empty? || parts[0].start_with?("#") } : []
    old_addresses = redirects.map { |parts| parts[0].chomp("/") }
    problems = redirects.filter_map do |old, new|
      "_redirects: #{old} goes to #{new}, which doesn't exist" if new.to_s.start_with?("/") && !exists.call(new)
    end
    site.pages.each do |page|
      next unless page.output_ext == ".html"

      html = page.output.to_s.gsub(/<!--.*?-->/m, "").gsub(%r{(<script\b[^>]*>).*?</script>}m, '\1')
      html.scan(/\s(?:href|src)="([^"]*)"/).flatten.uniq.each do |link|
        path = CGI.unescapeHTML(link).sub(/[?#].*/m, "")
        next if path.empty? || path.start_with?("//") || path.match?(/\A[a-z][a-z0-9+.-]*:/i)

        path = File.expand_path(path, page.url.end_with?("/") ? page.url : File.dirname(page.url))
        path = Jekyll::URL.unescape_path(path)
        next if exists.call(path) || old_addresses.include?(path.chomp("/"))

        problems << "#{page.path}: links to #{link}, which doesn't exist"
      end
    end
    # A broken link in the menu shows up on every page, so say it once.
    problems.group_by { |problem| problem[/links to .*/] || problem }.map do |link, all|
      all.size > 3 ? "every page (check the menu, header and footer): #{link}" : all
    end.flatten
  end
end

Jekyll::Hooks.register(:site, :after_reset) { |site| SiteCheck.stop_if(site, SiteCheck.check_settings(site)) }
Jekyll::Hooks.register(:site, :post_read) { |site| SiteCheck.stop_if(site, SiteCheck.check_events(site)) }
Jekyll::Hooks.register(:site, :post_write) { |site| SiteCheck.stop_if(site, SiteCheck.check_links(site)) }
