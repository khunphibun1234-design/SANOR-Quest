-- SANOR QUEST · Map 08 Weather & Nature Camp (world id 09) is playable: new classes open it too, and classes that
-- had every world open (ids 01–08) get it as well. A class where the teacher closed a world is left as it is.
alter table public.classes alter column worlds_open set default '{01,02,03,04,05,06,07,08,09}';
update public.classes set worlds_open = array_append(worlds_open, '09')
 where worlds_open @> '{01,02,03,04,05,06,07,08}' and not ('09' = any(worlds_open));
