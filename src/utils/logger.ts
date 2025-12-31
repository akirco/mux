const LOGFILE = "mux.log";
const file = Bun.file(LOGFILE);
const writer = file.writer();

export function log(message: string) {
  const timestamp = new Date().toISOString();
  writer.write(`[${timestamp}] ${message}\n`);
}
