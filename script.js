/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;
let toggle = false;

  
/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400,400); 

  //sets the background color
  background(0,249,226); 
}

/* DRAW LOOP REPEATS */
function draw(){
  angleMode(DEGREES);
  rectMode(CENTER);

  //Face
fill('#97583e');
  ellipse(width/2,height/2,175,200);

  //eyes
  if (toggle == true) {
    //Eyes closed
    fill(0);
    ellipse(170,170,eyeWidth,eyeHeight/8);
    ellipse(230,170,eyeWidth,eyeHeight/8);

  }
  else if(toggle == false) {
    //Eyes open
    fill('#ffffff');
      ellipse(170,170,eyeWidth,eyeHeight);
     ellipse(230,170,eyeWidth,eyeHeight);
//Pupils
    fill(0);
      ellipse(170,170,pupilWidth,pupilHeight);
    ellipse(230,170,pupilWidth,pupilHeight);
  }
  

  //Mouth
  arc(200,230,50,50,0,180);
  
  

  //text
  textSize(15);
  text("Click to see me close my eyes \n Click again to see me open my eyes", 20,20);
  
  
}
/* FUNCTIONS */
 function mousePressed() {
   toggle = !toggle;
 }