package src.phylo.controllers;

import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import src.phylo.entities.UpdateWritingRequest;
import src.phylo.entities.User;
import src.phylo.entities.Writing;
import src.phylo.repositories.WritingRepository;
import src.phylo.services.WritingService;
import src.phylo.utils.FileUtils;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/writing")
public class WritingController
{
        @Autowired
        private WritingService service;

        // GET

        // POST
        @PostMapping("/get")
        public ResponseEntity<Writing> GetWriting(@RequestBody User user, @RequestParam String name)
        {
                var writing = service.GetWriting(user, name);
                if (writing.isPresent()) return ResponseEntity.ok(writing.get());
                else return ResponseEntity.notFound().build();
        }

        @PostMapping("/get-all")
        public ResponseEntity<List<Writing>> GetWritings(@RequestBody User user)
        {
                return ResponseEntity.ok(service.GetWritings(user));
        }

        @PostMapping("/read")
        public ResponseEntity<String> ReadWriting(@RequestBody User user, @RequestParam String name)
        {
                System.out.println(user.getId());
                System.out.println(name);
                var writing = service.GetWriting(user, name);
                if (writing.isEmpty()) return ResponseEntity.notFound().build();

                String content = FileUtils.ReadWriting(user, name);
                return ResponseEntity.ok(content);
        }

        @PostMapping("/create")
        public ResponseEntity<Writing> CreateWriting(@RequestBody User user, @RequestParam String name)
        {
                var writing = service.CreateWriting(user, name);
                return writing != null ? ResponseEntity.ok(writing) : ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).build();
        }

        @PostMapping("/update-content")
        public ResponseEntity<?> UpdateWriting(@RequestBody UpdateWritingRequest body, @RequestParam String name)
        {
                try
                {
                        boolean success = FileUtils.WriteWriting(body.getUser(), name, body.getContent());
                        if (success)
                        {
                                service.UpdateDateModifiedToNow(body.getUser(), name);

                                return ResponseEntity.ok().build();
                        }
                        return ResponseEntity.notFound().build();
                }
                catch (IOException e)
                {
                        e.printStackTrace();
                        return ResponseEntity.internalServerError().build();
                }
        }

        // DELETE
        @DeleteMapping("/delete")
        public void DeleteWriting(@RequestBody User user, @RequestParam String name)
        {
                service.DeleteWriting(user, name);
        }
}
