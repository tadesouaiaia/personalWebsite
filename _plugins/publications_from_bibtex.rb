# The publication page and search index read this generated in-memory data.
# Edit _bibliography/papers.bib; do not maintain publications.json by hand.
require 'bibtex'
require 'fileutils'

module PersonalPublications
  SOURCE = '_bibliography/papers.bib'.freeze
  MONTHS = %w[jan feb mar apr may jun jul aug sep oct nov dec].freeze

  def self.month_number(value)
    month = value.to_s.strip.downcase.delete('{}"')
    number = month.match?(/\A\d{1,2}\z/) ? month.to_i : (MONTHS.index(month[0, 3]) || -1) + 1
    (1..12).cover?(number) ? number : 0
  end

  def self.category(fields, type)
    case fields['category'].to_s.downcase
    when 'article', 'preprint' then return 'Article'
    when 'abstract', 'conference abstract' then return 'Abstract'
    when 'book', 'book chapter' then return 'Book'
    when 'patent' then return 'Patent'
    end

    keywords = fields['keywords'].to_s.downcase
    return 'Abstract' if keywords.include?('conference abstract')
    return 'Book' if %w[book incollection inbook].include?(type)
    return 'Patent' if type == 'patent' || fields['url'].to_s.include?('patents.google.com') || fields['publisher'].to_s.match?(/patent/i)
    'Article'
  end

  class Generator < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      path = File.join(site.source, SOURCE)
      raise "Missing publication source: #{path}" unless File.file?(path)
      bib = BibTeX.open(path, parse_names: false)
      if bib.respond_to?(:errors) && !bib.errors.empty?
        raise "Invalid BibTeX in #{SOURCE}: #{bib.errors.map(&:to_s).join('; ')}"
      end
      bib.replace
      bib.join
      seen = {}
      rows = []
      bib.each do |entry|
        next unless entry.is_a?(BibTeX::Entry)
        key = entry.key.to_s
        raise "Duplicate BibTeX key: #{key}" if seen[key]
        seen[key] = true
        citation = entry.to_s
        decoded = entry.convert(:latex)
        fields = {}
        decoded.fields.each { |name, value| fields[name.to_s.downcase] = value.to_s.delete('{}').strip }
        type = entry.type.to_s
        raise "Missing title in BibTeX entry #{key}" if fields['title'].to_s.empty?
        year = fields['year'].to_s
        date = fields['date'].to_s
        year = date[0, 4] if year.empty? && date.match?(/\A\d{4}/)
        month = PersonalPublications.month_number(fields['month'])
        month = PersonalPublications.month_number(date[5, 2]) if month.zero? && date.match?(/\A\d{4}-\d{2}/)
        doi = fields['doi'].to_s.sub(%r{\Ahttps?://(?:dx\.)?doi\.org/}i, '').sub(/\Adoi:\s*/i, '')
        url = fields['url'].to_s
        url = "https://doi.org/#{doi}" if url.empty? && !doi.empty?
        if url.empty? && fields['archiveprefix'].to_s.downcase == 'arxiv' && !fields['eprint'].to_s.empty?
          url = "https://arxiv.org/abs/#{fields['eprint']}"
        end
        paper = fields.merge(
          'id' => key, 'type' => type, 'year' => year,
          'category' => PersonalPublications.category(fields, type),
          'authors_display' => fields['author'].to_s.split(/\s+and\s+/).join('; '),
          'venue' => [fields['journal'], fields['booktitle'], fields['publisher']].find { |v| v && !v.empty? }.to_s,
          'url' => url, 'bibtex' => citation
        )
        paper.delete('doi')
        paper['doi'] = doi unless doi.empty?
        rows << [paper, month, rows.length]
      end
      site.data['publications'] = rows.sort_by { |paper, month, index| [-paper['year'].to_i, -month, index] }.map(&:first)
      Jekyll.logger.info 'Publications:', "#{rows.length} entries from #{SOURCE} (year/month descending)"
    end
  end
end

# Export the authoritative source after Jekyll writes static assets. This replaces
# the old download in the build output, without ever overwriting source files.
Jekyll::Hooks.register :site, :post_write do |site|
  destination = File.join(site.dest, 'assets/bib/papers.bib')
  FileUtils.mkdir_p(File.dirname(destination))
  FileUtils.cp(File.join(site.source, PersonalPublications::SOURCE), destination)
end
