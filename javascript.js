const young = ["Enjoy your family's company","Have fun with your friends","Study, stay informed","Stay healthy","Go to school","Don't go to school","Hug your grandparents","Try Fernet"];
const adult = ["Travel as much as you can","Someday you'll find your soulmate","Say hi to your parents","Shall we grab a beer?","Work on your mind and body","Have sex right now","Drinking time with a friend","Take it easy"];
const senior = ["Take your time","Send your children a message","Ask for a hug","Keep moving","Have an asado","Sex, sex","Sleep","R.I.P."];

let age = 0

magic8ball = age => {
  if (age > 0 && age < 18) {
    return console.log(young[Math.floor(Math.random() * young.length)]);
    } 
    else if (age >= 18 && age < 45) {
        return console.log(adult[Math.floor(Math.random() * adult.length)]);
    } else {
        return console.log(senior[Math.floor(Math.random() * senior.length)]);
    }
};
magic8ball(20);

