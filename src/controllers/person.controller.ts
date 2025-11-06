import { Request, Response } from 'express';
import { PersonService } from '../services/person.service';
import { PersonMemoryRepository } from '../repositories/person.memory.repository';

const repository = new PersonMemoryRepository();
const service = new PersonService(repository);

export class PersonController {
  static async getAll(req: Request, res: Response) {
    const persons = await service.getAll();
    res.json(persons);
  }

  static async getById(req: Request, res: Response) {
    const person = await service.getById(req.params.id);
    if (!person) return res.status(404).json({ message: 'Person not found' });
    res.json(person);
  }

  static async create(req: Request, res: Response) {
    const newPerson = await service.create(req.body);
    res.status(201).json(newPerson);
  }

  static async update(req: Request, res: Response) {
    const updated = await service.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Person not found' });
    res.json(updated);
  }

  static async delete(req: Request, res: Response) {
    const deleted = await service.delete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Person not found' });
    res.status(204).send();
  }
}
