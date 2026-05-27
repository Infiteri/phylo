package src.phylo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import src.phylo.entities.User;
import src.phylo.services.UserService;

@RestController
@RequestMapping("/api/v1/user")
public class UserController
{
        @Autowired
        private UserService service;

        // GET
        @GetMapping("/get")
        public ResponseEntity<User> GetUser(@RequestParam String username, @RequestParam String password)
        {
                var user = service.GetUser(username, password);
                if (user.isEmpty()) return ResponseEntity.notFound().build();
                return ResponseEntity.ok(user.get());
        }

        // POST
        @PostMapping("/create")
        public ResponseEntity<User> CreateUser(@RequestBody User user)
        {
                var res = service.CreateUser(user.getUsername(), user.getPassword());
                if (res.isEmpty()) return ResponseEntity.notFound().build();
                return ResponseEntity.ok(res.get());
        }

        @PostMapping("/login")
        public ResponseEntity<User> Login(@RequestParam String username, @RequestParam String password)
        {
                // same method tho
                var user = service.GetUser(username, password);
                if (user.isEmpty()) return ResponseEntity.notFound().build();
                return ResponseEntity.ok(user.get());
        }


        // DELETE
        @DeleteMapping("/delete")
        public void DeleteUser(@RequestParam String username, @RequestParam String password)
        {
                service.DeleteUser(username, password);
        }
}
