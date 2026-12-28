{{- $entries := slice -}}
{{- $words := site.Data.words -}}
{{- $used := 0 -}}
{{- range where site.Pages "RawContent" "ne" "" -}}
  {{- $path := slice -}}
  {{- range .Ancestors.Reverse -}}
    {{- if not .IsHome -}}{{- $path = $path | append .Title -}}{{- end -}}
  {{- end -}}
  {{- $html := .Content | replaceRE `(?s)<nav class="pages">.*?</nav>` "" | replaceRE `(?s)<h[1-6] id="([^"]+)"[^>]*>(.*?)<a class="anchor".*?</h[1-6]>` "\x1f${1}\x1e${2}\x1e" -}}
  {{- $address := .RelPermalink | strings.TrimPrefix "/" | strings.TrimSuffix ".html" -}}
  {{- $sections := slice -}}
  {{- range $i, $part := split $html "\x1f" -}}
    {{- $id := "" -}}{{- $heading := "" -}}{{- $body := $part -}}
    {{- if $i -}}
      {{- $bits := split $part "\x1e" -}}
      {{- $id = index $bits 0 -}}
      {{- $heading = index $bits 1 | plainify | htmlUnescape -}}
      {{- $body = index $bits 2 -}}
    {{- end -}}
    {{- $text := $body | plainify | htmlUnescape | replaceRE "[‘’]" "'" | replaceRE "[“”]" "\"" | replaceRE `\s+` " " | strings.TrimSpace -}}
    {{- $section := dict "i" $id "h" $heading "x" $text -}}
    {{- $key := cond (eq $id "") $address (printf "%s#%s" $address $id) -}}
    {{- with index $words $key -}}{{- $section = merge $section (dict "k" .) -}}{{- $used = add $used 1 -}}{{- end -}}
    {{- $sections = $sections | append $section -}}
  {{- end -}}
  {{- $entries = $entries | append (dict "t" .Title "u" (strings.TrimPrefix "/" .RelPermalink) "p" $path "s" $sections) -}}
{{- end -}}
{{- if ne $used (len $words) }}{{ errorf "data/words.toml names a page or a section that does not exist (%d of %d found)" $used (len $words) }}{{ end -}}
window.searchIndex = {{ $entries | jsonify }};
