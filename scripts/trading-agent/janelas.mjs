// Janelas de execução em horário de Nova York (minutos desde 00:00 ET).
// O cron do GitHub atrasa de minutos a horas; por isso o pós-fechamento aceita run até o fim do dia
// (o dado é de fechamento, então rodar tarde continua válido; snapshotExiste evita duplicar).
export const JANELAS = {
  pre_open:      { ini: 8 * 60 + 45,  fim: 9 * 60 + 45 },
  mid_morning:   { ini: 10 * 60 + 45, fim: 11 * 60 + 45 },
  mid_afternoon: { ini: 13 * 60 + 45, fim: 14 * 60 + 45 },
  post_close:    { ini: 16 * 60 + 5,  fim: 23 * 60 + 59 },
};

export function slotPorMinuto(min) {
  for (const [slot, j] of Object.entries(JANELAS)) if (min >= j.ini && min <= j.fim) return slot;
  return null;
}
