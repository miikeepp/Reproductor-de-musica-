import { Node } from './Node';
import { Song } from './song';

export class DoublyLinkedList {
  head: Node<Song> | null = null;
  tail: Node<Song> | null = null;
  current: Node<Song> | null = null;

  addAtEnd(song: Song): void {
    const node = new Node(song);
    if (!this.head) {
      this.head = this.tail = this.current = node;
      return;
    }
    this.tail!.next = node;
    node.prev = this.tail;
    this.tail = node;
  }

  addAtStart(song: Song): void {
    const node = new Node(song);
    if (!this.head) {
      this.head = this.tail = this.current = node;
      return;
    }
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
  }

  addAtPosition(song: Song, position: number): void {
    if (position <= 0) return this.addAtStart(song);
    let temp = this.head;
    let index = 0;
    while (temp && index < position - 1) {
      temp = temp.next;
      index++;
    }
    if (!temp || !temp.next) return this.addAtEnd(song);
    const node = new Node(song);
    node.next = temp.next;
    node.prev = temp;
    temp.next.prev = node;
    temp.next = node;
  }

  getCurrentSong(): Song | null {
    return this.current ? this.current.value : null;
  }

  nextSong(): void {
    if (!this.current) return;
    this.current = this.current.next ? this.current.next : this.head;
  }

  prevSong(): void {
    if (!this.current) return;
    this.current = this.current.prev ? this.current.prev : this.tail;
  }

  deleteCurrent(): void {
    if (!this.current) return;
    const prev = this.current.prev;
    const next = this.current.next;
    if (prev) prev.next = next;
    else this.head = next;
    if (next) next.prev = prev;
    else this.tail = prev;
    this.current = next ? next : this.head;
    if (!this.head) {
      this.tail = null;
      this.current = null;
    }
  }

  toArray(): Song[] {
    const result: Song[] = [];
    let temp = this.head;
    while (temp) {
      result.push(temp.value);
      temp = temp.next;
    }
    return result;
  }
}
