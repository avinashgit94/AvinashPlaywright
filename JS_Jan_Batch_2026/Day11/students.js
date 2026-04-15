class students
{
    assignments()
    {
        console.log("Student can submit the assignment");
        
    }

        attendence()
    {
        console.log("Student have to attend every class");
        
    }

        interview()
    {
        console.log("Student have to attend interviews");
        
    }
}

student1 = new students()
student1.assignments()
student1.interview()
student1.name = "Avinash Goutam"
student1.role = "QA"
student1.phonenumber = [12345.5321]


console.log(student1.name);
console.log(student1.role);

