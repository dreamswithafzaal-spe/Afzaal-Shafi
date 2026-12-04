DROP POLICY "Anyone can send a message" ON public.contact_messages;
CREATE POLICY "Anyone can send a valid message" ON public.contact_messages
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(email) <= 255
  AND inquiry_type IN ('General inquiry','Business collaboration','Creative partnership','Mentorship inquiry','Speaking and opportunities')
  AND char_length(btrim(message)) BETWEEN 10 AND 4000
);