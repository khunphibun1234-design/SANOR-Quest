-- SANOR QUEST · Map 05 Festivals Around Thailand (world id 10) is playable: new classes open it too, and classes that
-- had every world open (ids 01–09) get it as well. A class where the teacher closed a world is left as it is.
alter table public.classes alter column worlds_open set default '{01,02,03,04,05,06,07,08,09,10}';
update public.classes set worlds_open = array_append(worlds_open, '10')
 where worlds_open @> '{01,02,03,04,05,06,07,08,09}' and not ('10' = any(worlds_open));
