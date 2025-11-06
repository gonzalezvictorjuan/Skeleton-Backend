import { Person } from '../interfaces/person.interface';

export interface PersonRepository {
  getAll(): Promise<Person[]>;
  getById(id: string): Promise<Person | null>;
  create(person: Omit<Person, 'id'>): Promise<Person>;
  update(
    id: string,
    person: Partial<Omit<Person, 'id'>>
  ): Promise<Person | null>;
  delete(id: string): Promise<boolean>;
}
