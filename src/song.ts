import type { ISong } from './interfaces/Isong';

export class Song implements ISong {
  public title: string;
  public artist: string;
  public url: string;

  constructor(title: string, artist: string, url: string) {
    this.title = title;
    this.artist = artist;
    this.url = url;
  }

  toString(): string {
    return `${this.title} - ${this.artist}`;
  }
}
