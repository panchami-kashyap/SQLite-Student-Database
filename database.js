const sqlite3=reqyuire('sqlite3');
const db=new sqlite3.Database("College.db",(err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("connected to database");
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS STUDENT(
        USN VARCHAR(10) PRIMARY KEY,
        FULLNAME TEXT,
        BRANCH TEXT,
        SEM INT,
        CGPA REAL,
        CONTACT TEXT
    `,(err)=>{
        if(!err){
            console.log('Table created successfully');
        }
    }
);

db.run(`
    INSERT INTO STUDENT(USN,FULLNAME,BRANCH,SEM,CGPA,CONTACT)VALUES
    ("NNM23IS119","Panchami Kashyap","ISE",5,9.21,"9876543120")
    `,(err)=>{
        if(!err){
            console.log("data has been inserted");
        }
    }
);

db.all(`SELECT * FROM STUDENT`,(err,row)=>{
    console.log('Records:\n');
    console.table(row);
});