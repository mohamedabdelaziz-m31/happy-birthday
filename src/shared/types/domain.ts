export interface Position {
  x: number;
  y: number;
}

export interface GuestMessage {
  id: number;
  x: number;
  y: number;
  html: string;
  rawText: string;
  author: string;
  created_at: string;
}

export interface CreateMessageInput {
  x: number;
  y: number;
  rawText: string;
  author: string;
}

export interface SiteSettings {
  recipient_name: string;
  birthday_title: string;
  birthday_date: string;
  profile_image: string;
  card1_title: string;
  card1_text: string;
  card1_image: string;
  card2_title: string;
  card2_text: string;
  card2_image: string;
  card3_title: string;
  card3_text: string;
  card3_image: string;
  small_letter_content: string;
  small_letter_author: string;
}
