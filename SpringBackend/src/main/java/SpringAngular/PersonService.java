package SpringAngular;

import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.OptimisticLockException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PersonService {

    private final PersonRepository personRepository;


    @Autowired
    public PersonService(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    @Transactional
    public Person savePerson(Person person) {
        if (person.getId() != null && person.getId() == 0) {
            person.setId(null);
        }
        if (person.getId() == null) {
            person.setVersion(0);
        } else {
            Optional<Person> existingPerson = personRepository.findById(person.getId());

            if (existingPerson.isPresent()) {
                Person dbPerson = existingPerson.get();

                if (!dbPerson.getVersion().equals(person.getVersion())) {
                    throw new OptimisticLockException("This person has been modified by another transaction.");
                }
            } else {
                throw new EntityNotFoundException("Person with id " + person.getId() + " not found.");
            }
        }
        return personRepository.save(person);
    }

    public void deletePerson(long id) {
        personRepository.deleteById(id);
    }
}
