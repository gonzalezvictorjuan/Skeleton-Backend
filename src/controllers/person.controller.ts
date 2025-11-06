import { Request, Response } from 'express';
import { PersonService } from '../services/person.service';

const personService = new PersonService();

export class PersonController {
  static getAll(req: Request, res: Response) {
    res.json(personService.getAll());
  }

  static getById(req: Request, res: Response) {
    const person = personService.getById(req.params.id);
    if (!person) return res.status(404).json({ message: 'Person not found' });
    res.json(person);
  }

  static create(req: Request, res: Response) {
    const newPerson = personService.create(req.body);
    res.status(201).json(newPerson);
  }

  static update(req: Request, res: Response) {
    const updated = personService.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Person not found' });
    res.json(updated);
  }

  static delete(req: Request, res: Response) {
    const deleted = personService.delete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Person not found' });
    res.status(204).send();
  }
}
