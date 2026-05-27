package src.phylo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import src.phylo.entities.Writing;

import java.util.List;
import java.util.Optional;

public interface WritingRepository extends JpaRepository<Writing, Integer>
{
        Optional<Writing> findByUserIdAndName(int userId, String name);

        List<Writing> findByUserId(int userId);
}
