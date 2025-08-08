drop database if exists WorkoutTracker;

create database WorkoutTracker;

use WorkoutTracker;

create table Users (
UserId int auto_increment primary key,
FirstName varchar(50) not null,
Email varchar(100) not null,
UserPassword varchar(200) not null
);

create table Workouts (
WorkoutId int auto_increment primary key,
UserId int,
WorkoutDate date not null,
WorkoutType varchar(50),
Duration int,
Intensity varchar(20),
Mood varchar(250),
Notes text,
foreign key (UserId) references Users(UserId)
);

create table Exercises (
ExerciseId int auto_increment primary key,
WorkoutId int,
ExerciseName varchar(200),
Sets int,
Reps int,
Weight int,
foreign key (WorkoutId) references Workouts(WorkoutId)
);

insert into Users (FirstName, Email, UserPassword)
values ("test user", "test@gmail.com", "1234");

insert into Workouts (UserId, WorkoutDate, WorkoutType, Duration, Intensity, Mood, Notes)
values (1, '2025-08-04', 'Cardio', 30, 'Moderate', 'Energetic', 'Test workout');

