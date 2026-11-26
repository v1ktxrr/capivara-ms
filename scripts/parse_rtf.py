import os
import re
import json
import sys

def rtf_to_text(rtf_content):
    # Convert RTF hex escapes like \'ed -> character in latin1/cp1252
    def decode_hex(match):
        hex_str = match.group(1)
        try:
            byte_val = bytes.fromhex(hex_str)
            return byte_val.decode('cp1252')
        except Exception:
            return ''

    # First decode \'XX hex escapes
    decoded = re.sub(r"\\\'([0-9a-fa-f]{2})", decode_hex, rtf_content)
    
    # Remove RTF control sequences like \f0, \b0, \b, \cf0, \fs24, \paperw11900, etc.
    # Replace \par or backslash-newline with newline
    decoded = re.sub(r'\\\r?\n', '\n', decoded)
    decoded = re.sub(r'\\par\b', '\n', decoded)
    
    # Strip all other control words \word or \word123 or \*...
    decoded = re.sub(r'\\[a-zA-Z0-9]+(-?[0-9]+)?\s?', '', decoded)
    
    # Strip braces { and }
    decoded = re.sub(r'[{}]', '', decoded)
    
    return decoded.strip()

def parse_curiosidades(rtf_filepath):
    with open(rtf_filepath, 'r', encoding='latin-1') as f:
        raw_content = f.read()

    # Clean RTF tags to plain text
    clean_text = rtf_to_text(raw_content)

    items = []
    
    # Split by "Título:"
    # Notice clean_text will have "Título:", "Curiosidade:", "Fonte:"
    blocks = re.split(r'Título:\s*', clean_text)
    
    idx = 1
    for block in blocks:
        block = block.strip()
        if not block:
            continue
        
        # Check if block contains "Curiosidade:" and "Fonte:"
        curiosidade_pos = block.find('Curiosidade:')
        fonte_pos = block.find('Fonte:')
        
        if curiosidade_pos != -1:
            titulo = block[:curiosidade_pos].strip()
            
            if fonte_pos != -1:
                curiosidade_text = block[curiosidade_pos + len('Curiosidade:'):fonte_pos].strip()
                fonte_text = block[fonte_pos + len('Fonte:'):].strip()
            else:
                curiosidade_text = block[curiosidade_pos + len('Curiosidade:'):].strip()
                fonte_text = "Desconhecida"
            
            # Clean trailing backslashes or extra spaces
            titulo = re.sub(r'\\+$', '', titulo).strip()
            curiosidade_text = re.sub(r'\\+$', '', curiosidade_text).strip()
            fonte_text = re.sub(r'\\+$', '', fonte_text).strip()
            
            # Basic validation
            if titulo and curiosidade_text:
                items.append({
                    "id": idx,
                    "titulo": titulo,
                    "curiosidade": curiosidade_text,
                    "fonte": fonte_text
                })
                idx += 1

    return items

if __name__ == '__main__':
    project_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    rtf_path = os.path.join(project_dir, 'Curiosidades-MS.rtf')
    out_dir = os.path.join(project_dir, 'src', 'data')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'curiosidades.json')

    # O JSON foi limpo e categorizado à mão depois da extração; reextrair apaga isso
    if os.path.exists(out_path) and '--force' not in sys.argv:
        sys.exit(f"{out_path} já existe e tem categorias e limpeza feitas à mão.\n"
                 "Reextrair do RTF apaga esse trabalho. Use --force se for mesmo isso.")

    curiosidades = parse_curiosidades(rtf_path)
    print(f"Total curiosidades extraídas: {len(curiosidades)}")

    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(curiosidades, f, ensure_ascii=False, indent=2)

    print(f"Salvo em: {out_path}")
