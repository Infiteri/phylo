package src.phylo.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "user")
public class User
{
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Integer id;

        @Column(name = "username")
        private String username;

        @Column(name = "password")
        private String password;

        public Integer getId()
        {
                return id;
        }

        public String getUsername()
        {
                return username;
        }

        public void setUsername(String username)
        {
                this.username = username;
        }

        public String getPassword()
        {
                return password;
        }

        public void setPassword(String password)
        {
                this.password = password;
        }
}
