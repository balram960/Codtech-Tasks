/*
  # Create Real-Time Chat Messages Table

  1. New Tables
    - `messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `username` (text) - Name of the user sending the message
      - `content` (text) - The message content
      - `created_at` (timestamptz) - Timestamp when message was created

  2. Security
    - Enable RLS on `messages` table
    - Add policy for anyone to read messages (public chat)
    - Add policy for anyone to insert messages (public chat)
    
  3. Indexes
    - Add index on created_at for efficient message history retrieval

  ## Notes
  This is a public chat application without authentication.
  Anyone can read and post messages.
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read messages"
  ON messages
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert messages"
  ON messages
  FOR INSERT
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS messages_created_at_idx ON messages(created_at DESC);