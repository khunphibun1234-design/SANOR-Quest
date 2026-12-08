-- SANOR QUEST · Map 07 Healthy Sports Day is playable: new classes open it too, and classes that had every
-- world open (01–06) get Map 07 as well. A class where the teacher closed a world is left as it is.
alter table public.classes alter column worlds_open set default '{01,02,03,04,05,06,07}';
update public.classes set worlds_open = array_append(worlds_open, '07')
 where worlds_open @> '{01,02,03,04,05,06}' and not ('07' = any(worlds_open));
