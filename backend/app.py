from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])


# connect to database

myDB = mysql.connector.connect(
        host="localhost",
        database="WorkoutTracker",
        user="root",
        password="Python123"
    )

print("Connected to MySQL:", myDB.is_connected())


@app.route("/")
def home():
    return jsonify({"message": "Workout Tracker API is running"})

# WORKOUTS

# Get all workouts

@app.route("/workouts", methods=["GET"])
def get_all_workouts():
    cursor = myDB.cursor(dictionary=True)
    cursor.execute("select * from Workouts")
    workouts = cursor.fetchall()
    cursor.close()
    return jsonify(workouts)

# Get one workout by ID

@app.route("/workouts/<int:id>", methods=["GET"])
def get_workout(id):
    cursor = myDB.cursor(dictionary=True)
    cursor.execute("select * from workouts where WorkoutId = %s", (id,))
    workout = cursor.fetchone()
    cursor.close()
    if workout:
        return jsonify(workout)
    else:
        return jsonify({"error": "Workout not found"}), 404
    
# Add a workout

@app.route("/workouts", methods=["POST"])
def add_workout():
    data = request.json
    if isinstance(data.get("Mood"), list):
        data["Mood"] = ", ".join(data["Mood"])
    cursor = myDB.cursor()
    cursor.execute(
    """
    insert into Workouts (UserId, WorkoutDate, WorkoutType, Duration, Intensity, Mood, Notes)
    values (%s, %s, %s, %s, %s, %s, %s)
    """,
     (
        data["UserId"],
        data["WorkoutDate"],
        data.get("WorkoutType"),
        data.get("Duration"),
        data.get("Intensity"),
        data.get("Mood"),
        data.get("Notes")
     )
    )
    myDB.commit()
    cursor.close()
    return jsonify({"message": "Workout added successfully"}), 201
    
    
    

# Update a workout

@app.route("/workouts/<int:id>", methods=["PUT"])
def update_workout(id):
    try:
        data = request.json
        cursor = myDB.cursor()
        cursor.execute(
        """
        update Workouts set
            UserId = %s,
            WorkoutDate = %s,
            WorkoutType = %s,
            Duration = %s,
            Intensity = %s,
            Mood = %s,
            Notes = %s
        where WorkoutId = %s
        
        """,
        (
            data["UserId"],
            data["WorkoutDate"],
            data.get("WorkoutType"),
            data.get("Duration"),
            data.get("Intensity"),
            data.get("Mood"),
            data.get("Notes"),
            id
        )
        
        )
        myDB.commit()
        cursor.close()
        return jsonify({"message": "Workout updated successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
 
# Delete a workout
    
@app.route("/workouts/<int:id>", methods=["DELETE"])
def delete_workout(id):
    try:
     cursor = myDB.cursor()
     cursor.execute("delete from Workouts where WorkoutId = %s", (id,))
     myDB.commit()
     cursor.close()
     return jsonify({"message": "Workout deleted successfully"})
    except Exception as e:
            return jsonify({"error": str(e)}), 500
        

# EXERCISES

# Get all exercises

@app.route("/exercises", methods=["GET"])
def get_exercises():
    try:
        cursor = myDB.cursor(dictionary=True)
        cursor.execute("select * from Exercises")
        exercises = cursor.fetchall()
        cursor.close()
        return jsonify(exercises)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
# Get one exercise by ID

@app.route("/exercises/<int:id>", methods=["GET"])
def get_exercise(id):
    try:
        cursor = myDB.cursor(dictionary=True)
        cursor.execute("select * from exercises where ExerciseId = %s", (id,))
        exercise = cursor.fetchone()
        cursor.close()
        if exercise:
            return jsonify(exercise)
        else:
            return jsonify({"error": "Exercise not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    

# Add a new exercise

@app.route("/exercises", methods = ["POST"])
def add_exercises():
    try:
        data = request.json
        cursor = myDB.cursor()
        cursor.execute(
    """
    insert into exercises (WorkoutId, ExerciseName, Sets, Reps, Weight)
    values (%s, %s, %s, %s, %s)
    """,
    (
        data["WorkoutId"],
        data["ExerciseName"],
        data.get("Sets"),
        data.get("Reps"),
        data.get("Weight"),
    )
        )
        myDB.commit()
        cursor.close()
        return jsonify({"message": "Exercise added successfully"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
        

# Update an exercise

@app.route("/exercises/<int:id>", methods=["PUT"])
def update_exercise(id):
    try:
        data = request.json
        cursor = myDB.cursor()
        cursor.execute(
    """
    update Exercises set
        WorkoutId = %s,
        ExerciseName = %s,
        Sets = %s,
        Reps = %s,
        Weight = %s
    where ExerciseId = %s
    """,
    (
        data["WorkoutId"],
        data["ExerciseName"],
        data.get("Sets"),
        data.get("Reps"),
        data.get("Weight"),
        id
    )
        )
        myDB.commit()
        cursor.close()
        return jsonify({"message": "Exercise updated successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/exercises/<int:id>", methods = ["DELETE"])
def delete_exercise(id):
    try: 
        cursor = myDB.cursor()
        cursor.execute("delete from Exercises where ExerciseId = %s", (id,))
        myDB.commit()
        cursor.close()
        return jsonify({"message": "Exercise deleted successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)