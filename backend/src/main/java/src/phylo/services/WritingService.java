package src.phylo.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import src.phylo.Vars;
import src.phylo.entities.User;
import src.phylo.entities.Writing;
import src.phylo.repositories.UserRepository;
import src.phylo.repositories.WritingRepository;
import src.phylo.utils.FileUtils;

import java.io.File;
import java.io.IOException;
import java.lang.reflect.WildcardType;
import java.nio.file.Path;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class WritingService
{
        @Autowired
        private WritingRepository repo;

        @Autowired
        private UserRepository userRepo;

        public Optional<Writing> GetWriting(User user, String name)
        {
                return repo.findByUserIdAndName(user.getId(), name);
        }

        public List<Writing> GetWritings(User user)
        {
                return repo.findByUserId(user.getId());
        }

        public Writing CreateWriting(User user, String name)
        {
                {
                        Optional<Writing> exist = repo.findByUserIdAndName(user.getId(), name);
                        if (exist.isPresent())
                                return null;
                }

                // create files
                try
                {
                        String username = user.getUsername();
                        if (username == null)
                                username = userRepo.findById(user.getId()).get().getUsername();

                        FileUtils.CreateWritingDirectoryAndFile(username, name);
                } catch (IOException e)
                {
                        e.printStackTrace();
                        return null;
                }

                Writing w = new Writing();
                w.setName(name);
                w.setUser(user);
                repo.save(w);
                return w;
        }

        public void DeleteWriting(User user, String name)
        {
                var writing = repo.findByUserIdAndName(user.getId(), name);
                if (writing.isEmpty()) return;
                repo.deleteById(writing.get().getId());

                String username = user.getUsername();
                if (username == null)
                {
                        username = userRepo.findById(user.getId()).get().getUsername();
                }

                if (username == null) return;

                try
                {
                        FileUtils.DeleteWritingDirectory(username, name);
                } catch (IOException e)
                {
                        e.printStackTrace();
                }
        }

        public void UpdateDateModifiedToNow(User user, String name)
        {
                repo.findByUserIdAndName(user.getId(), name).ifPresent(w ->
                {
                        w.setDateModified(LocalDateTime.now());
                        repo.save(w);
                });
        }
}
