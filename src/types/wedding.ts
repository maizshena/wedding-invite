export interface AcaraEvent {
  id: string;
  label: string;
  type: string;
  date: string;
  time: string;
  venue: string;
  address: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface WeddingData {
  groomName: string;
  brideName: string;
  coupleInitials: string;
  weddingDate: string;
  location: VenueLocation;
  story: Story;
  events: AcaraEvent[];
  gallery: Gallery; 
  mapEmbedUrl: string;
  venueAddress: string;
}

export interface StoryPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface Story {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  accentParagraphIndex: number;
  photos: StoryPhoto[];
}

export interface VenueLocation {
  eyebrow: string;
  title: string;
  venueName: string;
  venueAddress: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
}

export interface Gallery {
  eyebrow: string;
  title: string;
  captionMain: string;
  photos: GalleryPhoto[];
}