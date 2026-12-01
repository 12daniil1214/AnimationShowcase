/* Утилита: чтение параметров адресной строки (?name=value). */
export function getParam(name, search = window.location.search) {
  return new URLSearchParams(search).get(name);
}
