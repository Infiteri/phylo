package src.phylo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import src.phylo.entities.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer>
{
        Optional<User> findByUsername(String username);

        boolean existsByUsername(String username);

        void deleteByUsername(String username);
}
