-- Catalog expansion (15 showcases): allow seven new business sectors.
alter table public.projects drop constraint if exists projects_sector_check;
alter table public.projects add constraint projects_sector_check check (sector in (
  'kesehatan','keuangan','teknologi','restoran','pendidikan','kerajinan','tambang','manufaktur',
  'kecantikan','hukum','fashion','properti','pertanian','otomotif','pariwisata'
));
