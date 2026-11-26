/**
 * Semelhança entre duas curiosidades: fração de palavras relevantes (5+ letras, sem acento)
 * que a menor delas divide com a outra. 1 = uma contém a outra; 0 = nada em comum.
 * Serve para achar o mesmo fato contado com outras palavras.
 */

const STOP = new Set(
  ('para pelo pela como mais muito quando onde essa esse este esta isso tambem apenas sobre entre ' +
   'depois antes porque ainda estado regiao cidade grosso pantanal campo grande').split(' ')
);

const sem = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function palavras(item) {
  return new Set(
    (sem(`${item.titulo} ${item.curiosidade}`).match(/[a-z0-9]{5,}/g) || []).filter(p => !STOP.has(p))
  );
}

export function semelhanca(a, b) {
  const A = a instanceof Set ? a : palavras(a);
  const B = b instanceof Set ? b : palavras(b);
  let comum = 0;
  for (const p of A) if (B.has(p)) comum++;
  return comum / Math.max(1, Math.min(A.size, B.size));
}

// A base revisada chega a 0,5 (duas versões da lenda da sopa paraguaia); acima disto é repetição
export const LIMITE_REPETIDO = 0.55;
// A partir disto vale uma leitura humana antes de aceitar um item novo
export const LIMITE_REVISAR = 0.3;
