import { Person } from '../interfaces/person.interface';
import { PersonRepository } from './person.repository';
import { randomUUID } from 'crypto';

export class PersonMemoryRepository implements PersonRepository {
  private persons: Person[] = [];

  async getAll(): Promise<Person[]> {
    return this.persons;
  }

  async getById(id: string): Promise<Person | null> {
    return this.persons.find((p) => p.id === id) || null;
  }

  async create(personData: Omit<Person, 'id'>): Promise<Person> {
    const newPerson: Person = { id: randomUUID(), ...personData };
    this.persons.push(newPerson);
    return newPerson;
  }

  async update(
    id: string,
    personData: Partial<Omit<Person, 'id'>>
  ): Promise<Person | null> {
    const index = this.persons.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.persons[index] = { ...this.persons[index], ...personData };
    return this.persons[index];
  }

  async delete(id: string): Promise<boolean> {
    const initialLength = this.persons.length;
    this.persons = this.persons.filter((p) => p.id !== id);
    return this.persons.length < initialLength;
  }
}
