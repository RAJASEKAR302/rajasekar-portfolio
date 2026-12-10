import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowDown, ArrowRight, BriefcaseBusiness, Code2, Download, GraduationCap, Github, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, Volume2, VolumeX, Cpu, ExternalLink, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import './style.css';

const profile = {
  name: 'Rajasekar G', title: 'Full Stack Developer | IoT Engineer', location: 'Chennai, Tamil Nadu, India',
  email: 'rajasekar.23ec@licet.ac.in', linkedin: 'https://www.linkedin.com/in/rajasekar-g-9a784b258',
  github: 'https://github.com/rajasekar302', intro: 'Building scalable applications, smart IoT solutions, and technology that makes an impact.'
};

const projects = [
  { id:'trakr', title:'TRAKR — Smartwatch Health & GPS Platform', short:'Smartwatch, IoT & GPS', category:'IoT / Full Stack', stack:'Angular · TypeScript · Node.js · Express · MySQL · TCP/IP · Kafka · Redis · Firebase FCM · TensorFlow.js', description:'A connected wearable platform combining device telemetry, health monitoring, GPS tracking, geofencing, notifications and operational workflows.', details:['Worked on smartwatch telemetry through TCP/IP communication for health and device data streams.','Built application interfaces and backend APIs for health monitoring and device operations.','Worked on GPS tracking, geofence triggers and automated security notifications.','Contributed to Airtel IoT SIM integration, SIM management, CRM ticket workflows and device replacement lifecycle.','Supported API validation, testing, debugging and production deployment on Linux, Apache and PM2.'] },
  { id:'bmn', title:'Book My Nurse', short:'Healthcare platform', category:'Full Stack', stack:'Angular · TypeScript · Node.js · Express · MySQL · Apache · PM2', description:'A full-stack healthcare platform supporting nurse onboarding, customer bookings, schedules and service matching.', details:['Developed responsive frontend workflows for healthcare services.','Implemented backend REST APIs and business logic.','Worked with transactional MySQL data and optimized queries.','Supported Linux-based deployment and application maintenance.'] },
  { id:'lora', title:'Secure Offline Location Tracking', short:'GPS & LoRa network', category:'IoT / Embedded', stack:'GPS Modules · LoRa · Wearable Hardware', description:'An offline location-tracking and emergency-alert concept using GPS coordinates and LoRa wireless communication.', details:['Captured location coordinates through GPS modules.','Transmitted coordinate packets over LoRa radio links to base stations.','Designed around offline tracking and emergency alert scenarios.'] },
  { id:'arduino', title:'Arduino Keyboard Door Lock', short:'Embedded security prototype', category:'Embedded', stack:'Arduino · LCD · Keypad · Buzzer', description:'A password-based electronic door-lock prototype with visual and audio feedback.', details:['Implemented password-based lock and unlock interaction.','Used an LCD to guide the user and display system feedback.','Added buzzer feedback for access status.'] },
];

const skills = [
  ['Frontend', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'SCSS'],
  ['Backend & APIs', 'Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Authorization', 'TCP/IP socket programming'],
  ['Database', 'MySQL', 'SQL', 'Relational database design', 'Query optimization'],
  ['Messaging, caching & analytics', 'Apache Kafka', 'KafkaJS', 'Redis', 'Redis Cluster', 'Firebase FCM', 'TensorFlow.js'],
  ['IoT & hardware', 'GPS tracking', 'Geofencing', 'Device telemetry', 'Arduino', 'LoRa'],
  ['Infrastructure & tools', 'Linux', 'Ubuntu Server', 'Apache', 'PM2', 'Git', 'GitHub', 'SFTP', 'Cron jobs', 'MS Excel'],
  ['Programming', 'JavaScript', 'TypeScript', 'Python fundamentals', 'OOP'],
];

const portfolioSections = {
  about: { title:'Rajasekar G', eyebrow:'THE PERSON BEHIND THE BUILDS', description:'Full Stack Developer with 2+ years of experience building production-focused web, IoT and healthcare applications. I work across responsive interfaces, backend services, databases, device communication and deployment.', points:['Based in Chennai, Tamil Nadu, India.','Focused on Angular, TypeScript, Node.js, Express.js and MySQL.','Experience with connected wearable devices, GPS tracking, geofencing and real-time telemetry.','Interested in building reliable products and solving practical engineering problems.'] },
  experience: { title:'Professional Experience', eyebrow:'CAREER JOURNEY', description:'Software Developer at ResQ Consultants, Chennai — September 2024 to Present.', points:['Build responsive Angular applications and Node.js/Express backend services.','Develop business logic, REST APIs, authentication and secure data processing.','Work with MySQL schemas, transactional workflows, indexing and complex SQL queries.','Integrate smartwatch telemetry, GPS tracking, geofencing and automated alerts.','Test, debug and support Linux/Ubuntu deployments using Apache and PM2.','Earlier: Embedded Design & Manufacturing Intern at RAXTECH, July–August 2023; worked on Arduino-based wireless data pipelines and embedded unit testing.'] },
  education: { title:'Education & Academic Journey', eyebrow:'LEARNING FOUNDATION', description:'Electronics and Communication Engineering foundation with practical software, embedded and hardware projects.', points:['B.E. Electronics and Communication Engineering — Loyola-ICAM College of Engineering and Technology, Chennai (2020–2023), CGPA 7.60.','Diploma in Electronics and Communication Engineering — Pt. Lee Chengalvaraya Naicker Polytechnic College, Chennai (2020), 75%.','10th Standard — CSI Bishop Corrie Anglo Indian Higher Secondary School, 66.8%.','Academic presentation: NIMATRONICS — animatronics, mechanized puppetry and the intersection of animation and electronics.','Languages: English, Tamil and Telugu.'] },
  skills: { title:'Technical Skills', eyebrow:'MY TECHNICAL UNIVERSE', description:'A broad toolkit spanning frontend, backend, databases, messaging, IoT, infrastructure and programming.', points:skills.map(([group,...items])=>`${group}: ${items.join(', ')}`) },
  contact: { title:'Let’s Connect', eyebrow:'CONTACT HARBOUR', description:'I’m interested in building meaningful products and connecting with engineering teams.', points:[`Email: ${profile.email}`,'Location: Chennai, Tamil Nadu, India','LinkedIn: linkedin.com/in/rajasekar-g-9a7b4b25b','GitHub: github.com/rajasekar302'] },
  projects: { title:'Projects', eyebrow:'INNOVATION DISTRICT', description:'Explore the projects I have worked on across IoT, healthcare platforms, location tracking and embedded systems.', points:projects.map(p=>`${p.title} — ${p.description}`) },
};

// Positions are safe stopping points in front of each building, not inside the building meshes.
const TOUR_STOPS = [
  { id:'trakr', label:'TRAKR', position:[-4,.58,.05], title:'TRAKR — Smartwatch & GPS', body:projects[0].description, points:projects[0].details, stack:projects[0].stack },
  { id:'bmn', label:'BOOK MY NURSE', position:[3.4,.58,.05], title:'BOOK MY NURSE — Healthcare Platform', body:projects[1].description, points:projects[1].details, stack:projects[1].stack },
  { id:'projects', label:'MY PROJECTS', position:[6,.58,3.0], title:'MY PROJECTS — Explore my work', body:'Explore my embedded and location-tracking projects.', points:[`${projects[2].title}: ${projects[2].description}`, ...projects[2].details, `${projects[3].title}: ${projects[3].description}`, ...projects[3].details] },
  { id:'experience', label:'EXPERIENCE', position:[-6,.58,3.1], title:'EXPERIENCE — My career journey', body:portfolioSections.experience.description, points:portfolioSections.experience.points },
  { id:'education', label:'EDUCATION', position:[-3.2,.58,6.15], title:'EDUCATION — Academic journey', body:portfolioSections.education.description, points:portfolioSections.education.points },
  { id:'skills', label:'SKILLS', position:[3.2,.58,6.05], title:'SKILLS — Technical skills', body:'Explore the technologies and engineering tools I use.', points:portfolioSections.skills.points },
  { id:'contact', label:'CONTACT', position:[6.4,.58,6.2], title:'CONTACT — Let’s connect', body:portfolioSections.contact.description, points:portfolioSections.contact.points },
];

function Building({ position, size=[2,1.5,2], color='#d8b58d', label, sub, target, onSelect, night, tower=false, showLabel=true }) {
  const [w,h,d] = size;
  return <group position={position}>
    <mesh position={[0,h/2,0]} castShadow receiveShadow><boxGeometry args={[w,h,d]} /><meshStandardMaterial color={color} roughness={.72} metalness={.08} /></mesh>
    {Array.from({length:Math.max(2,Math.floor(h*1.4))}).map((_,i)=><group key={i}>
      {[-1,1].map(side=><mesh key={side} position={[side*(w/2+.006),.28+i*.48,0]}><boxGeometry args={[.025,.24,d*.72]} /><meshStandardMaterial color={night?'#8acfff':'#9fd7f4'} emissive={night?'#3b8bc9':'#000000'} emissiveIntensity={night?1:.0}/></mesh>)}
      {[-1,1].map(side=><mesh key={`z${side}`} position={[0,.28+i*.48,side*(d/2+.006)]}><boxGeometry args={[w*.72,.24,.025]} /><meshStandardMaterial color={night?'#8acfff':'#9fd7f4'} emissive={night?'#3b8bc9':'#000000'} emissiveIntensity={night?1:.0}/></mesh>)}
    </group>)}
    <mesh position={[0,h+.045,0]}><boxGeometry args={[w+.12,.09,d+.12]}/><meshStandardMaterial color="#f1d8b2"/></mesh>
    {tower && <><mesh position={[0,h+.48,0]}><cylinderGeometry args={[.22,.38,.9,12]}/><meshStandardMaterial color="#2d668c" metalness={.65} roughness={.25}/></mesh><mesh position={[0,h+.95,0]}><sphereGeometry args={[.12,16,16]}/><meshStandardMaterial color="#8bd9ff" emissive="#299bff" emissiveIntensity={2}/></mesh></>}
    <mesh position={[0,.16,d/2+.02]}><boxGeometry args={[w*.62,.26,.035]}/><meshStandardMaterial color="#1c2734" emissive="#142b40" emissiveIntensity={night?1:.2}/></mesh>
    {showLabel&&<Html position={[0,h+.55,0]} center distanceFactor={14} zIndexRange={[20,0]} style={{pointerEvents:'auto'}}><button className="world-label" onClick={()=>onSelect(target)}><span>{label}</span><small>{sub}</small></button></Html>}
  </group>;
}

function Road({ points, width=.28 }) {
  const curve=useMemo(()=>new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),[points]);
  const geometry=useMemo(()=>new THREE.TubeGeometry(curve,70,width,7,false),[curve,width]);
  return <mesh geometry={geometry} position={[0,.12,0]} receiveShadow><meshStandardMaterial color="#353b43" roughness={.9}/></mesh>;
}
function Tree({position,scale=1}) { return <group position={position} scale={scale}><mesh position={[0,.28,0]}><cylinderGeometry args={[.055,.09,.56,6]}/><meshStandardMaterial color="#765039"/></mesh><mesh position={[0,.72,0]}><coneGeometry args={[.42,.9,7]}/><meshStandardMaterial color="#39764d" roughness={.9}/></mesh><mesh position={[0,1.03,0]}><coneGeometry args={[.3,.7,7]}/><meshStandardMaterial color="#4c9259" roughness={.9}/></mesh></group>; }
function Car({start=[-4,.25,1],end=[4,.25,1],speed=1}) { const ref=useRef(); useFrame(({clock})=>{if(ref.current){const t=(clock.getElapsedTime()*speed*.055)%1;ref.current.position.lerpVectors(new THREE.Vector3(...start),new THREE.Vector3(...end),t);}}); return <group ref={ref} position={start}><mesh><boxGeometry args={[.55,.22,.3]}/><meshStandardMaterial color="#e7a64d" metalness={.25}/></mesh><mesh position={[0,.13,0]}><boxGeometry args={[.28,.13,.27]}/><meshStandardMaterial color="#9fc7d8"/></mesh>{[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={`${x}${z}`} position={[x*.18,-.12,z*.14]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.07,.07,.05,10]}/><meshStandardMaterial color="#17191c"/></mesh>))}</group>; }

function Avatar({tourStep,onArrive,onStartTour,avatarRef,paused}) {
  const leftLeg=useRef(),rightLeg=useRef(),leftArm=useRef(),rightArm=useRef(),arrived=useRef(-1),walking=useRef(false);
  const start=new THREE.Vector3(0,.58,5.2);
  useFrame(({clock},delta)=>{
    const root=avatarRef.current; if(!root)return;
    const target=tourStep>=0?new THREE.Vector3(...TOUR_STOPS[tourStep].position):start;
    const current=root.position; const dx=target.x-current.x,dz=target.z-current.z; const distance=Math.hypot(dx,dz);
    if(tourStep<0){current.lerp(start,1-Math.exp(-3*delta));}
    walking.current=tourStep>=0&&!paused&&distance>.12;
    if(walking.current){const speed=4.5;const step=Math.min(distance,speed*delta);current.x+=(dx/distance)*step;current.z+=(dz/distance)*step;root.rotation.y=Math.atan2(dx,dz);}
    const swing=walking.current?Math.sin(clock.elapsedTime*11)*.55:Math.sin(clock.elapsedTime*1.5)*.025;
    if(leftLeg.current)leftLeg.current.rotation.x=swing;if(rightLeg.current)rightLeg.current.rotation.x=-swing;
    if(leftArm.current)leftArm.current.rotation.x=-swing*.65;if(rightArm.current)rightArm.current.rotation.x=swing*.65;
    if(tourStep>=0&&!paused&&distance<=.12&&arrived.current!==tourStep){arrived.current=tourStep;onArrive?.(tourStep);}
    if(tourStep<0)arrived.current=-1;
  });
  return <group ref={avatarRef} position={[0,.58,5.2]} onClick={(event)=>{event.stopPropagation();if(tourStep<0)onStartTour?.();}}>
    <mesh position={[0,.34,0]} castShadow><capsuleGeometry args={[.19,.48,5,10]}/><meshStandardMaterial color="#172331" roughness={.8}/></mesh>
    <mesh position={[0,.76,0]} castShadow><sphereGeometry args={[.17,18,16]}/><meshStandardMaterial color="#bd8969" roughness={.75}/></mesh>
    <mesh position={[0,.87,-.01]}><sphereGeometry args={[.174,16,12,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#20232b"/></mesh>
    <mesh position={[0,.34,.193]}><boxGeometry args={[.2,.12,.018]}/><meshStandardMaterial color="#e6a54b" emissive="#9b5b1c" emissiveIntensity={.35}/></mesh>
    <group ref={leftArm} position={[-.22,.49,0]}><mesh position={[0,-.16,0]}><capsuleGeometry args={[.065,.26,4,8]}/><meshStandardMaterial color="#172331"/></mesh></group>
    <group ref={rightArm} position={[.22,.49,0]}><mesh position={[0,-.16,0]}><capsuleGeometry args={[.065,.26,4,8]}/><meshStandardMaterial color="#172331"/></mesh></group>
    <group ref={leftLeg} position={[-.1,.12,0]}><mesh position={[0,-.14,0]}><capsuleGeometry args={[.075,.28,4,8]}/><meshStandardMaterial color="#263d55"/></mesh></group>
    <group ref={rightLeg} position={[.1,.12,0]}><mesh position={[0,-.14,0]}><capsuleGeometry args={[.075,.28,4,8]}/><meshStandardMaterial color="#263d55"/></mesh></group>
  </group>;
}

function BirdFlock(){
  const flock=useRef();
  const wings=useRef([]);
  useFrame(({clock})=>{
    const t=clock.elapsedTime;
    if(flock.current){flock.current.position.set(Math.sin(t*.12)*7,5.6+Math.sin(t*.7)*.28,Math.cos(t*.12)*7);flock.current.rotation.y=t*.12+Math.PI/2;}
    wings.current.forEach((wing,i)=>{if(wing)wing.rotation.z=Math.sin(t*8+i)*.48;});
  });
  return <group ref={flock}>
    {[0,1,2,3].map((i)=><group key={i} position={[i*.42,Math.sin(i*2)*.18,(i%2)*.38]} scale={.72}>
      <mesh><coneGeometry args={[.11,.42,5]}/><meshStandardMaterial color="#263849"/></mesh>
      <mesh ref={el=>wings.current[i]=el} position={[-.16,.02,0]} rotation={[0,0,.2]}><boxGeometry args={[.34,.035,.12]}/><meshStandardMaterial color="#263849"/></mesh>
      <mesh position={[.16,.02,0]}><boxGeometry args={[.34,.035,.12]}/><meshStandardMaterial color="#263849"/></mesh>
    </group>)}
  </group>;
}

function IslandWalker({startAngle=0,radius=5,speed=.15,shirt='#d58d52'}){
  const root=useRef();
  const legs=useRef([]);
  useFrame(({clock})=>{
    if(!root.current)return;
    const a=startAngle+clock.elapsedTime*speed;
    root.current.position.set(Math.cos(a)*radius,.52,Math.sin(a)*radius);
    root.current.rotation.y=-a+Math.PI/2;
    legs.current.forEach((leg,i)=>{if(leg)leg.rotation.x=Math.sin(clock.elapsedTime*5+i*Math.PI)*.28;});
  });
  return <group ref={root}>
    <mesh position={[0,.34,0]}><capsuleGeometry args={[.095,.3,4,7]}/><meshStandardMaterial color={shirt}/></mesh>
    <mesh position={[0,.62,0]}><sphereGeometry args={[.105,10,10]}/><meshStandardMaterial color="#bd8969"/></mesh>
    <mesh position={[0,.72,-.015]}><sphereGeometry args={[.108,10,8,0,Math.PI*2,0,Math.PI*.45]}/><meshStandardMaterial color="#29313b"/></mesh>
    {[-.055,.055].map((x,i)=><group key={i} ref={el=>legs.current[i]=el} position={[x,.16,0]}><mesh position={[0,-.09,0]}><capsuleGeometry args={[.035,.17,3,6]}/><meshStandardMaterial color="#33465a"/></mesh></group>)}
  </group>;
}

function WalkingDog({startAngle=0}){
  const root=useRef();
  const legs=useRef([]);
  const tail=useRef();
  useFrame(({clock})=>{
    if(!root.current)return;
    const t=clock.elapsedTime;
    const a=startAngle+t*.11;
    root.current.position.set(Math.cos(a)*4.2,.48,Math.sin(a)*4.2);
    root.current.rotation.y=-a+Math.PI/2;
    legs.current.forEach((leg,i)=>{if(leg)leg.rotation.x=Math.sin(t*7+i*Math.PI*.5)*.3;});
    if(tail.current)tail.current.rotation.z=Math.sin(t*5)*.35;
  });
  return <group ref={root}>
    <mesh position={[0,.2,0]} scale={[1.45,.72,.72]}><sphereGeometry args={[.22,12,10]}/><meshStandardMaterial color="#b47c4d"/></mesh>
    <mesh position={[.24,.34,.02]}><sphereGeometry args={[.14,12,10]}/><meshStandardMaterial color="#c28d5d"/></mesh>
    <mesh position={[.34,.3,.12]}><sphereGeometry args={[.045,8,8]}/><meshStandardMaterial color="#20232a"/></mesh>
    <group ref={tail} position={[-.3,.27,0]}><mesh position={[-.13,.08,0]} rotation={[0,0,-.5]}><capsuleGeometry args={[.035,.18,3,6]}/><meshStandardMaterial color="#9a643d"/></mesh></group>
    {[-.18,.18].flatMap((x)=>[-.1,.1].map((z,i)=><group key={`${x}-${z}`} ref={el=>legs.current.push(el)} position={[x,.13,z]}><mesh position={[0,-.08,0]}><capsuleGeometry args={[.035,.14,3,6]}/><meshStandardMaterial color="#875a3b"/></mesh></group>))}
  </group>;
}

function Boat({position=[-8,-.05,0],speed=1}) { const ref=useRef(); useFrame(({clock})=>{if(ref.current){ref.current.position.x=position[0]+Math.sin(clock.elapsedTime*speed*.22)*2.2;ref.current.position.z=position[2]+Math.cos(clock.elapsedTime*speed*.22)*1.1;ref.current.rotation.y=Math.sin(clock.elapsedTime*speed*.22)*.8;}}); return <group ref={ref} position={position}><mesh><coneGeometry args={[.22,.9,4]}/><meshStandardMaterial color="#4b3024"/></mesh><mesh position={[0,.22,0]}><boxGeometry args={[.16,.42,.16]}/><meshStandardMaterial color="#f7e9c9"/></mesh><mesh position={[0,.48,0]}><coneGeometry args={[.2,.45,3]}/><meshStandardMaterial color="#fff4db" side={THREE.DoubleSide}/></mesh></group>; }
function Balloon(){const ref=useRef();useFrame(({clock})=>{if(ref.current){ref.current.position.y=5.7+Math.sin(clock.elapsedTime*.45)*.22;ref.current.position.x=7.4+Math.sin(clock.elapsedTime*.12)*.35;}});return <group ref={ref} position={[7.4,5.7,-5]}><mesh><sphereGeometry args={[.62,20,16]}/><meshStandardMaterial color="#f0a83d"/></mesh><mesh position={[0,-.76,0]}><cylinderGeometry args={[.12,.16,.22,8]}/><meshStandardMaterial color="#8b5c32"/></mesh></group>;}
function Airplane(){const ref=useRef();useFrame(({clock})=>{if(ref.current){const t=clock.elapsedTime*.12;ref.current.position.set(-8+((t%1)*16),6.8+Math.sin(t*2)*.18,-5+Math.sin(t*1.5)*1.5);}});return <group ref={ref}><mesh><boxGeometry args={[.95,.09,.16]}/><meshStandardMaterial color="#f7f5ef"/></mesh><mesh><boxGeometry args={[.25,.035,1.2]}/><meshStandardMaterial color="#d8e6ef"/></mesh></group>;}
function Waterfall(){const ref=useRef();useFrame(({clock})=>{if(ref.current)ref.current.material.opacity=.45+Math.sin(clock.elapsedTime*2)*.07;});return <group position={[8,.1,7.8]}><mesh ref={ref} position={[0,.45,0]}><boxGeometry args={[1.15,1.15,.08]}/><meshStandardMaterial color="#b7e7f2" transparent opacity={.5}/></mesh><mesh position={[0,-.2,.08]}><boxGeometry args={[1.4,.16,.25]}/><meshStandardMaterial color="#d5e7e8"/></mesh></group>;}
function Lighthouse({position=[-8,.5,-3]}){return <group position={position}><mesh position={[0,.9,0]}><cylinderGeometry args={[.28,.48,1.8,10]}/><meshStandardMaterial color="#f2e8d5"/></mesh><mesh position={[0,1.65,0]}><cylinderGeometry args={[.33,.3,.22,10]}/><meshStandardMaterial color="#b94d3d"/></mesh><mesh position={[0,1.85,0]}><coneGeometry args={[.25,.35,10]}/><meshStandardMaterial color="#a43f35"/></mesh><pointLight position={[0,1.8,0]} color="#ffd58a" intensity={1.1} distance={5}/></group>;}

function TourCamera({tourStep,avatarRef}){
  const {camera}=useThree();
  useFrame((_,delta)=>{
    if(tourStep<0||!avatarRef.current)return;
    const avatar=avatarRef.current;
    // Keep a wide, elevated overview of the island. Follow only slightly so the
    // avatar remains visible without zooming into a single building.
    const desired=new THREE.Vector3(13+avatar.position.x*.18,13.5,19+avatar.position.z*.16);
    const look=new THREE.Vector3(avatar.position.x*.22,.75,avatar.position.z*.22);
    camera.position.lerp(desired,1-Math.exp(-1.25*delta));
    camera.lookAt(look);
  });
  return null;
}

function Island({night,onSelect,tourStep,tourArrived,onArrive,onStartTour,avatarRef,paused}){
  const water=useRef();
  const tourActive=tourStep>=0;
  const visibleTourLabel=tourActive&&!tourArrived&&!paused?TOUR_STOPS[tourStep]?.id:null;
  const labelVisible=(id)=>!tourActive||visibleTourLabel===id;
  const landGeometry=useMemo(()=>{const shape=new THREE.Shape();const count=28;for(let i=0;i<count;i++){const a=(i/count)*Math.PI*2;const variation=1+0.055*Math.sin(i*2.17)+0.035*Math.cos(i*3.71);const x=Math.cos(a)*10.1*variation,z=Math.sin(a)*9.35*variation;if(i===0)shape.moveTo(x,z);else shape.lineTo(x,z);}shape.closePath();return new THREE.ExtrudeGeometry(shape,{depth:.9,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.24,bevelThickness:.18,curveSegments:5});},[]);
  useFrame(({clock})=>{if(water.current)water.current.position.y=-.28+Math.sin(clock.elapsedTime*.65)*.018;});
  return <>
    <fog attach="fog" args={[night?'#18243b':'#e8c7a8',24,48]}/>
    <ambientLight intensity={night?.42:1.1}/><directionalLight position={[-8,13,7]} intensity={night?1.1:1.9} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><pointLight position={[0,6,0]} color="#62baff" intensity={night?1.8:.65}/>
    {night?<Stars radius={45} depth={30} count={180} factor={2} fade speed={.25}/>:<Sparkles count={24} scale={[20,5,20]} size={1.2} speed={.12} opacity={.35}/>}
    <mesh ref={water} rotation={[-Math.PI/2,0,0]} position={[0,-.28,0]}><circleGeometry args={[15,64]}/><meshStandardMaterial color={night?'#173e60':'#3f9db3'} roughness={.3} metalness={.18}/></mesh>
    <mesh geometry={landGeometry} rotation={[-Math.PI/2,0,0]} position={[0,-.605,0]} castShadow receiveShadow><meshStandardMaterial color="#557b4e" roughness={.96}/></mesh>
    <Road points={[[-8,.2,2],[-5,.2,4],[-2,.2,3],[0,.2,1],[3,.2,2],[6,.2,4],[8,.2,1]]} width={.22}/><Road points={[[-6,.2,-3],[-3,.2,-5],[0,.2,-4],[3,.2,-5],[6,.2,-2]]} width={.18}/>
    <Building position={[0,.62,-1.1]} size={[1.7,4.2,1.7]} color="#397a9b" label="RG DEVELOPER TOWER" sub="About Rajasekar G" target="about" onSelect={onSelect} showLabel={labelVisible('about')} night tower/>
    <Building position={[-4,.62,-1.5]} size={[2.4,1.8,1.9]} color="#9b8067" label="TRAKR" sub="Smartwatch & GPS" target="trakr" onSelect={onSelect} showLabel={labelVisible('trakr')} night/>
    <Building position={[3.4,.62,-1.7]} size={[2.35,1.9,1.9]} color="#d5b68d" label="BOOK MY NURSE" sub="Healthcare Platform" target="bmn" onSelect={onSelect} showLabel={labelVisible('bmn')} night/>
    <Building position={[6,.62,1.5]} size={[1.8,1.35,1.7]} color="#8c9a9e" label="MY PROJECTS" sub="Explore my work" target="projects" onSelect={onSelect} showLabel={labelVisible('projects')} night/>
    <Building position={[-6,.62,1.5]} size={[1.9,1.5,1.8]} color="#a38b72" label="EXPERIENCE" sub="My career journey" target="experience" onSelect={onSelect} showLabel={labelVisible('experience')} night/>
    <Building position={[-3.2,.62,4.5]} size={[1.8,1.2,1.7]} color="#b69a78" label="EDUCATION" sub="Academic journey" target="education" onSelect={onSelect} showLabel={labelVisible('education')} night/>
    <Building position={[3.2,.62,4.2]} size={[1.9,1.3,1.8]} color="#638b91" label="SKILLS" sub="Technical skills" target="skills" onSelect={onSelect} showLabel={labelVisible('skills')} night/>
    <Building position={[6.4,.62,4.5]} size={[1.5,1.2,1.5]} color="#b6a184" label="CONTACT" sub="Let's connect" target="contact" onSelect={onSelect} showLabel={labelVisible('contact')} night/>
    {Array.from({length:22}).map((_,i)=>{const a=i/22*Math.PI*2,r=7.7+(i%3)*.45;return <Tree key={i} position={[Math.cos(a)*r,.48,Math.sin(a)*r]} scale={.68+(i%4)*.11}/>;})}
    <Car start={[-7,.65,2]} end={[7,.65,2]} speed={.8}/><Car start={[6,.65,-3]} end={[-6,.65,-3]} speed={.52}/>
    <Lighthouse/><Boat position={[-8,-.08,-1]} speed={1}/><Boat position={[8,-.08,7]} speed={.7}/><Balloon/><Airplane/><Waterfall/>
    <group position={[7.8,.5,7.4]}><mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.52,.52,.08,24]}/><meshStandardMaterial color="#d7dce0"/></mesh><mesh position={[0,.08,0]}><torusGeometry args={[.42,.055,7,24]}/><meshStandardMaterial color="#e7f2ff" emissive="#8acfff" emissiveIntensity={night?1.6:.25}/></mesh></group>
    <BirdFlock/><IslandWalker startAngle={.5} radius={4.8} speed={.16} shirt="#d58d52"/><IslandWalker startAngle={3.2} radius={5.8} speed={-.12} shirt="#4d8da5"/><WalkingDog startAngle={2.1}/>
    <Avatar tourStep={tourStep} onArrive={onArrive} onStartTour={onStartTour} avatarRef={avatarRef} paused={paused}/>
  </>;
}
function World({night,onSelect,tourStep,tourArrived,onArrive,onStartTour,avatarRef,paused}){
  return <Canvas shadows dpr={[1,1.2]} camera={{position:[13,12.5,18],fov:48}} gl={{antialias:false,alpha:true,powerPreference:'high-performance'}} performance={{min:0.65}}>
    <Suspense fallback={null}><Island night={night} onSelect={onSelect} tourStep={tourStep} tourArrived={tourArrived} onArrive={onArrive} onStartTour={onStartTour} avatarRef={avatarRef} paused={paused}/></Suspense>
    <OrbitControls makeDefault enabled={tourStep<0} minDistance={16} maxDistance={32} maxPolarAngle={Math.PI/2.08} minPolarAngle={.28} target={[0,1.2,0]} enableDamping dampingFactor={.08}/>
    <TourCamera tourStep={tourStep} avatarRef={avatarRef}/>
  </Canvas>;
}

function App(){
  const [night,setNight]=useState(false),[sound,setSound]=useState(false),[active,setActive]=useState(''),[menu,setMenu]=useState(false),[tourStep,setTourStep]=useState(-1),[tourArrived,setTourArrived]=useState(false),[techOpen,setTechOpen]=useState(false),[paused,setPaused]=useState(false),[soundReady,setSoundReady]=useState(false);
  const audioRef=useRef(null),avatarRef=useRef();
  const selectedProject=projects.find(p=>p.id===active),selectedSection=portfolioSections[active];
  const currentStop=tourStep>=0?TOUR_STOPS[tourStep]:null;
  const open=(id)=>{setActive(id);setMenu(false);};
  const startTour=()=>{setActive('');setTourStep(0);setTourArrived(false);setPaused(false);};
  const arrive=(step)=>{if(step===tourStep&&!paused)setTourArrived(true);};
  const nextStop=()=>{if(tourStep>=TOUR_STOPS.length-1){setTourStep(-1);setTourArrived(false);setPaused(false);return;}setTourStep(v=>v+1);setTourArrived(false);setPaused(false);setActive('');};
  const previousStop=()=>{if(tourStep>0){setTourStep(v=>v-1);setTourArrived(false);setPaused(false);setActive('');}};
  useEffect(()=>{if(!sound)return;let ctx;try{ctx=new(window.AudioContext||window.webkitAudioContext)();const master=ctx.createGain();master.gain.value=.012;master.connect(ctx.destination);const osc=ctx.createOscillator(),filter=ctx.createBiquadFilter();osc.type='sine';osc.frequency.value=110;filter.type='lowpass';filter.frequency.value=190;osc.connect(filter);filter.connect(master);osc.start();ctx.resume?.();audioRef.current={ctx,osc};setSoundReady(true);}catch{setSoundReady(false);}return()=>{if(audioRef.current){audioRef.current.osc.stop();audioRef.current.ctx.close();audioRef.current=null;}};},[sound]);
  const closePopup=()=>setActive('');
  return <div className={night?'app night':'app'}>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">RG</span><span><b>Rajasekar G</b><small>Full Stack Developer</small></span></a>
      <nav className={menu?'nav open':'nav'}>{[['home','Home'],['about','About'],['projects','Projects'],['experience','Experience'],['skills','Skills'],['contact','Contact']].map(([id,label])=><a key={id} className={id==='home'?'selected':''} href={`#${id}`} onClick={e=>{e.preventDefault();if(id==='home'){setTourStep(-1);setActive('');window.scrollTo({top:0,behavior:'smooth'});}else open(id);}}>{label}</a>)}</nav>
      <div className="top-actions"><a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github/></a><button aria-label="Toggle day and night" onClick={()=>setNight(v=>!v)}>{night?<Moon/>:<Sun/>}</button><button className="menu-button" onClick={()=>setMenu(v=>!v)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><div className="script">Hello, I'm <span>↘</span></div><h1>Rajasekar G</h1><h2>Full Stack Developer <i>|</i> IoT Engineer</h2><div className="experience-badge"><strong>2+</strong> Years of Professional Experience</div><p>{profile.intro}</p><button className="primary-btn" onClick={startTour}><span>◎</span> Explore My World <ArrowRight size={17}/></button><a className="resume-link" href="./rajasekar-g-resume.pdf" download>Download Resume <Download size={14}/></a></div>
        <div className="world-wrap"><World night={night} onSelect={open} tourStep={tourStep} tourArrived={tourArrived} onArrive={arrive} onStartTour={startTour} avatarRef={avatarRef} paused={paused}/><div className="world-hint"><span></span></div><div className="world-caption"></div>
          {currentStop&&tourArrived&&!paused&&<div className="world-tour-card"><div className="tour-card-head"><div className="tour-progress">GUIDED JOURNEY · {tourStep+1} / {TOUR_STOPS.length}</div><button className="tour-end" onClick={()=>{setTourStep(-1);setTourArrived(false);setPaused(false);}}>End tour</button></div><h3>{currentStop.title}</h3><p>{currentStop.body}</p>{currentStop.stack&&<div className="tour-stack">{currentStop.stack}</div>}<ul>{currentStop.points?.map((point,i)=><li key={i}>{point}</li>)}</ul><div className="tour-actions"><button onClick={previousStop} disabled={tourStep===0}><ChevronLeft size={15}/> Previous</button><button onClick={()=>setPaused(true)}><Pause size={14}/> Pause</button><button className="tour-next" onClick={nextStop}>{tourStep===TOUR_STOPS.length-1?'Finish tour':'Next location'} <ChevronRight size={15}/></button></div></div>}
          {currentStop&&(!tourArrived||paused)&&<div className="world-tour-status"><span className="tour-pulse"/>{paused?'Tour paused':`Walking to ${currentStop.label}…`}<button onClick={()=>setPaused(v=>!v)}>{paused?<Play size={14}/>:<Pause size={14}/>} {paused?'Resume':'Pause'}</button><button onClick={()=>setTourStep(-1)}>End tour</button></div>}
        </div>
        <div className="tech-strip"><b>My Tech Stack</b><div className="tech-icons"><span className="tech-angular">A</span><span className="tech-node">node</span><span className="tech-mysql">MySQL</span><span className="tech-js">JS</span><span className="tech-py">Py</span><span className="tech-linux">♟</span><button onClick={()=>setTechOpen(v=>!v)}>{techOpen?'− less':'+ more'}</button></div>{techOpen&&<div className="tech-expanded">{skills.map(([group,...items])=><div key={group}><b>{group}</b><p>{items.join(' · ')}</p></div>)}</div>}</div>
        <div className="hero-scroll"></div>
      </section>
      <section className="content-section about-section" id="about"><div className="section-kicker">01 / ABOUT</div><h2>Engineering ideas into <em>real-world impact.</em></h2><p className="lead">I'm Rajasekar, a Full Stack Developer working across web applications, backend systems and connected IoT products.</p><div className="about-grid"><article><MapPin/><h3>Based in Chennai</h3><p>{profile.location}</p></article><article><Code2/><h3>Full-stack engineering</h3><p>Responsive Angular applications, Node.js services, REST APIs and relational data systems.</p></article><article><Cpu/><h3>IoT & connected devices</h3><p>Device telemetry, GPS tracking, geofencing and real-time hardware communication.</p></article></div></section>
      <section className="content-section projects-section" id="projects"><div className="section-kicker">02 / SELECTED WORK</div><h2>Projects built to <em>make a difference.</em></h2><div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.id}><div className={`project-art art-${i+1}`}><span>{String(i+1).padStart(2,'0')}</span><Code2 size={42}/><small>{p.category}</small></div><div className="project-info"><div className="project-eyebrow">{p.short}</div><h3>{p.title}</h3><p>{p.description}</p><div className="stack">{p.stack}</div><button className="text-link" onClick={()=>open(p.id)}>View case study <ArrowRight size={15}/></button></div></article>)}</div></section>
      <section className="content-section experience-section" id="experience"><div className="section-kicker">03 / EXPERIENCE</div><h2>Where I've <em>built and learned.</em></h2><div className="timeline"><article><span className="timeline-dot"/><small>SEP 2024 — PRESENT</small><h3>Software Developer · ResQ Consultants</h3><p>Full Stack Web & IoT Solutions · Chennai</p><ul><li>Build responsive Angular applications and Node.js/Express backend services.</li><li>Work with MySQL schemas, transactional workflows and complex queries.</li><li>Integrate smartwatch telemetry, GPS tracking, geofencing and notification pipelines.</li><li>Test, debug and support Linux deployments using Apache and PM2.</li></ul></article><article><span className="timeline-dot"/><small>JUL 2023 — AUG 2023</small><h3>Embedded Design & Manufacturing Intern · RAXTECH</h3><p>Hardware Engineering Division · Chennai</p><ul><li>Developed Arduino-based two-way wireless data pipeline prototypes.</li><li>Tested, calibrated and configured embedded units.</li></ul></article></div></section>
      <section className="content-section skills-section" id="skills"><div className="section-kicker">04 / TOOLKIT</div><h2>My technical <em>universe.</em></h2><div className="skills-grid">{skills.map(([group,...items])=><article key={group}><h3>{group}</h3><div>{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>
      <section className="content-section education-section" id="education"><div className="section-kicker">05 / EDUCATION</div><h2>Learning that shaped <em>my foundation.</em></h2><div className="education-grid"><article><GraduationCap/><small>2020 — 2023</small><h3>B.E. Electronics and Communication Engineering</h3><p>Loyola-ICAM College of Engineering and Technology, Chennai</p><b>CGPA 7.60</b></article><article><GraduationCap/><small>2020</small><h3>Diploma · Electronics and Communication Engineering</h3><p>Pt. Lee Chengalvaraya Naicker Polytechnic College, Chennai</p><b>75%</b></article><article><GraduationCap/><small>10th Standard</small><h3>CSI Bishop Corrie Anglo Indian Higher Secondary School</h3><b>66.8%</b></article></div><div className="extra-learning"><h3>Academic presentation</h3><p><b>NIMATRONICS</b> — a presentation exploring animatronics, mechanized puppetry and the intersection of animation and electronics.</p><h3>Languages</h3><p>English · Tamil · Telugu</p></div></section>
      <section className="contact-section" id="contact"><div className="section-kicker">06 / CONTACT</div><h2>Have an idea? Let's <em>build something.</em></h2><p>I'm interested in building meaningful products and connecting with engineering teams.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> {profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub <ExternalLink size={14}/></a><a href="./rajasekar-g-resume.pdf" download><Download/> Download Resume</a></div><a className="primary-btn" href={`mailto:${profile.email}?subject=Let's%20connect`}><Mail size={17}/> Get in touch</a></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Rajasekar G</span><span>Designed By G.Rajasekar</span><span>Chennai, India</span></footer>
    {(selectedProject||selectedSection)&&<div className="modal-backdrop" onClick={closePopup}><div className="project-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={closePopup}><X/></button><div className="section-kicker">{selectedProject?'PROJECT CASE STUDY':selectedSection.eyebrow}</div><h2>{selectedProject?.title||selectedSection.title}</h2><p>{selectedProject?.description||selectedSection.description}</p><h3>{selectedProject?'My contributions':'Explore this area'}</h3><ul>{(selectedProject?.details||selectedSection.points).map((d,i)=><li key={i}>{d}</li>)}</ul>{selectedProject&&<div className="stack">{selectedProject.stack}</div>}{active==='contact'&&<div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> Email Rajasekar</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub</a></div>}</div></div>}
     
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
