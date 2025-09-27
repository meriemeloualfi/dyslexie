export interface Game {
    id: number;
    title: string;
    pairs: {
      id: number;
      text: string;
      image_url: string;
    }[];
  }