-- Plataformas disponibles.
INSERT INTO plataformas (id, codigo, nombre)
VALUES
  ('plataforma-pc', 'pc', 'PC'),
  ('plataforma-switch', 'switch', 'Nintendo Switch')
ON CONFLICT(id) DO NOTHING;

-- Ficha compartida del juego.
INSERT INTO juegos (id, slug, titulo)
VALUES
  ('juego-hollow-knight', 'hollow-knight', 'Hollow Knight')
ON CONFLICT(id) DO NOTHING;

-- Plataformas en las que está disponible.
INSERT INTO juegos_plataformas (id, juego_id, plataforma_id)
VALUES
  (
    'hollow-knight-pc',
    'juego-hollow-knight',
    'plataforma-pc'
  ),
  (
    'hollow-knight-switch',
    'juego-hollow-knight',
    'plataforma-switch'
  )
ON CONFLICT(id) DO NOTHING;