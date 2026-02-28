import '../App.css';

export default function ExampleComponent(){
    return(
        <>
            <section className='w-full mt-38'>
                <div>
                <div class="w-[50%] m-auto phoneWidth">
                    <div class="w-full bg-white rounded-tr-xl rounded-tl-xl p-2 flex justify-between items-center">
                        <div class="flex gap-3">
                            <div class="w-8 h-8 rounded-full bg-red-600"></div>
                            <div class="w-8 h-8 rounded-full bg-yellow-300"></div>
                            <div class="w-8 h-8 rounded-full bg-green-500"></div>
                        </div>
                        <p class="text-2xl font font-semibold text-white">Example</p>
                    </div>
                    <div class="w-full bg-black p-5 border-r-4 border-l-4 border-white">
                        <p class="text-right text-yellow-300">JavaScript</p>
                    </div>
                    <div class="w-full bg-black p-5 rounded-br-xl rounded-bl-xl text-white overflow-y-auto border-r-4 border-b-4 border-l-4 border-white">
<pre>
{`
var request = new XMLHttpRequest();

request.open('get' , 'https://electronics-store-api-two.vercel.app');

request.send()

request.addEventListener("readystatechange" , function(){
    if(this.readyState == 4 && this.status == 200){
        var requestData = JSON.parse(this.response);

        var allLaptops = requestData.products;
        disPlayLaptops(allLaptops)
    }
});

function disPlayLaptops(laptopArray){
    var container = '';

    for(var i = 0 ; i < laptopArray.length ; i++){
        container += '
            card Code
        '
    }
    yourPlace.innerHTML = container
}
`}
</pre>
                    </div>
                </div>
            </div>
            </section>
        </>
    )
}