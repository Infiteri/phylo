package src.phylo.entities;

import jakarta.persistence.*;
import org.springframework.boot.context.properties.bind.DefaultValue;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Date;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import jakarta.persistence.Column;
import java.util.Date;

@Entity
@Table(name="writing")
public class Writing
{
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Integer id;

        @ManyToOne
        @JoinColumn(name = "id_user", referencedColumnName = "id")
        private User user;

        @Column(name="name")
        private String name;


        @Column(name="date_created")
        @CreationTimestamp
        private LocalDateTime dateCreated;

        @Column(name="date_modified")
        @UpdateTimestamp
        private LocalDateTime dateModified;

        public Integer getId()
        {
                return id;
        }

        public User getUser()
        {
                return user;
        }

        public void setUser(User user)
        {
                this.user = user;
        }

        public String getName()
        {
                return name;
        }

        public void setName(String name)
        {
                this.name = name;
        }

        public LocalDateTime getDateCreated()
        {
                return dateCreated;
        }

        public void setDateCreated(LocalDateTime dateCreated)
        {
                this.dateCreated = dateCreated;
        }

        public LocalDateTime getDateModified()
        {
                return dateModified;
        }

        public void setDateModified(LocalDateTime dateModified)
        {
                this.dateModified = dateModified;
        }
}
