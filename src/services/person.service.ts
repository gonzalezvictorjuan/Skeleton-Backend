import { Person } from '../interfaces/person.interface';
import { randomUUID } from 'crypto';

export class PersonService {
  private persons: Person[] = [];

  getAll(): Person[] {
    return this.persons;
  }

  getById(id: string): Person | undefined {
    return this.persons.find((p) => p.id === id);
  }

  create(personData: Omit<Person, 'id'>): Person {
    const newPerson: Person = { id: randomUUID(), ...personData };
    this.persons.push(newPerson);
    return newPerson;
  }

  update(
    id: string,
    personData: Partial<Omit<Person, 'id'>>
  ): Person | undefined {
    const index = this.persons.findIndex((p) => p.id === id);
    if (index === -1) return undefined;
    this.persons[index] = { ...this.persons[index], ...personData };
    return this.persons[index];
  }

  delete(id: string): boolean {
    const initialLength = this.persons.length;
    this.persons = this.persons.filter((p) => p.id !== id);
    return this.persons.length < initialLength;
  }
}
