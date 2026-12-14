CREATE INDEX gallery_photos_position ON gallery_photos(position, id);
CREATE INDEX ads_history_order ON ads(active DESC, position, id);
