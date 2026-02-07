
function A() {
    throw new Error("This is error");
}

async function resolver() {
  let [arr,res] ?= A();

}



