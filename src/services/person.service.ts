import { Person } from '../interfaces/person.interface';
import { PersonRepository } from '../repositories/person.repository';

export class PersonService {
  constructor(private repository: PersonRepository) {}

  getAll(): Promise<Person[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Person | null> {
    return this.repository.getById(id);
  }

  create(personData: Omit<Person, 'id'>): Promise<Person> {
    return this.repository.create(personData);
  }

  update(
    id: string,
    personData: Partial<Omit<Person, 'id'>>
  ): Promise<Person | null> {
    return this.repository.update(id, personData);
  }

  delete(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}
