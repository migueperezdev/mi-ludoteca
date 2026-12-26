-- Plataformas disponibles.
INSERT INTO plataformas (id, codigo, nombre)
VALUES
  ('plataforma-pc', 'pc', 'PC'),
  ('plataforma-switch', 'switch', 'Nintendo Switch')
ON CONFLICT(id) DO NOTHING;

-- Fichas compartidas de los juegos.
INSERT INTO juegos (id, slug, titulo)
VALUES
  ('juego-hollow-knight', 'hollow-knight', 'Hollow Knight'),
  ('juego-celeste', 'celeste', 'Celeste'),
  ('juego-stardew-valley', 'stardew-valley', 'Stardew Valley'),
  (
    'juego-super-mario-odyssey',
    'super-mario-odyssey',
    'Super Mario Odyssey'
  )
ON CONFLICT(id) DO NOTHING;

-- Relación entre cada juego y sus plataformas.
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
  ),
  (
    'celeste-pc',
    'juego-celeste',
    'plataforma-pc'
  ),
  (
    'celeste-switch',
    'juego-celeste',
    'plataforma-switch'
  ),
  (
    'stardew-valley-pc',
    'juego-stardew-valley',
    'plataforma-pc'
  ),
  (
    'stardew-valley-switch',
    'juego-stardew-valley',
    'plataforma-switch'
  ),
  (
    'super-mario-odyssey-switch',
    'juego-super-mario-odyssey',
    'plataforma-switch'
  )
ON CONFLICT(id) DO NOTHING;