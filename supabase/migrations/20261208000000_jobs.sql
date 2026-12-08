-- SANOR QUEST · Map 08 Dream Jobs Day is playable: new classes open it too, and classes that had every
-- world open (01–07) get Map 08 as well. A class where the teacher closed a world is left as it is.
alter table public.classes alter column worlds_open set default '{01,02,03,04,05,06,07,08}';
update public.classes set worlds_open = array_append(worlds_open, '08')
 where worlds_open @> '{01,02,03,04,05,06,07}' and not ('08' = any(worlds_open));
