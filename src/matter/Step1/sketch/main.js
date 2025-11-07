const elem = document.querySelector("#matter-box");
console.log(elem);

// module aliases ver=let,const도 가능
// const Engine = Matter.Engine,
//   Render = Matter.Render,
//   Runner = Matter.Runner,
//   Bodies = Matter.Bodies,
//   Composite = Matter.Composite;
const { Engine, Render, Runner, Bodies, Composite } = Matter;

// create an engine matter.Engine.create()라고 써도됨
const engine = Engine.create();

// create a renderer
const render = Render.create({
  element: elem,
  engine: engine,
});

// create two boxes and a ground 스케치 가운데 중심
const boxA = Bodies.rectangle(400, 200, 100, 80);
const boxB = Bodies.rectangle(450, 50, 120, 80);
const ground = Bodies.rectangle(400, 610, 810, 60, { isStatic: true });
//

// add all of the bodies to the world=composite
Composite.add(engine.world, [boxA, boxB, ground]);

// run the renderer
Render.run(render);

// create runner
const runner = Runner.create();

// run the engine
Runner.run(runner, engine);
