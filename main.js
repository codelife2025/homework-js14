let barier = 51;

function getFeedback(param1, param2){

    if(param1 < 51){
        console.log(` სამწუხაროდ ${param2} თქვენ ვერ გადალახეთ მინიმალური ბარიერი, თქვენ დაგაკლდათ ${ barier - param1} ქულა, უკეთესად მოემზადეთ,`)
    }
    else if(param1 >= 51 && param1<90 ){ 
        console.log(`გილოცავთ ${param2} , თქვენ ${param1 - barier} ქულით მეტი აიღეთ ბარიერზე, `);
    
    }
    else{
        console.log(`${param2} ძალიან კარგი შედეგი გაქვს.`);
    }


    }

getFeedback(40, "Spartak");
getFeedback(70, "Kvara");
getFeedback(94, "Rafael");