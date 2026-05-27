package src.phylo.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import src.phylo.entities.User;
import src.phylo.repositories.UserRepository;
import src.phylo.utils.FileUtils;

import java.util.Optional;

@Service
public class UserService
{

        @Autowired
        private UserRepository repo;

        public Optional<User> CreateUser(String username, String password)
        {
                if (repo.findByUsername(username).isPresent())
                        return Optional.empty();

                User u = new User();
                u.setUsername(username);
                u.setPassword(password);

                // create the user folders
                try
                {
                        if (!FileUtils.CreateUserDirectory(username))
                        {
                                return Optional.empty();
                        }
                } catch (Exception ex)
                {
                        ex.printStackTrace();
                }

                return Optional.of(repo.save(u));
        }

        public Optional<User> GetUser(String username, String password)
        {
                return repo.findByUsername(username)
                        .filter(u -> u.getPassword().equals(password));
        }

        public void DeleteUser(String username, String password)
        {
                var user = GetUser(username, password);
                if (user.isPresent())
                        repo.deleteById(user.get().getId());

                try
                {
                        FileUtils.DeleteUserDirectory(username);
                } catch (Exception ex)
                {
                        ex.printStackTrace();
                }
        }
}
