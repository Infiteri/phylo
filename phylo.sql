create database if not exists phylo;
use phylo;

create table if not exists user (
  id int not null auto_increment,
  username varchar(255) default null unique,
  password varchar(500) default null,
  primary key (id),
  unique key (username)
);

create table if not exists writing (
  id int not null auto_increment,
  name varchar(255) default null,
  date_created datetime default (curdate()),
  date_modified datetime default (curdate()),
  id_user int default null,
  primary key (id),
  foreign key (id_user) references user(id) on delete cascade
);