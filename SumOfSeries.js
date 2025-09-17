var n ,sum = 0;
n = parseInt(prompt("Enter a N value :"));

for(var i=1;i<=n;i++){
    sum = sum + i;
}
document.write("<h2> The Sum of Series is : "+sum+"</h2>");
alert("The sum of series is : "+sum);