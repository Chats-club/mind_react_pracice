import "./Body.css";
import Component from "./Component";
function Body() {
    const data=[
    {title:"Moblie Wireframes",discription:"Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiên",name:"Mindx school",index:3,date:"April 12"},
    {title:"Moblie Wireframes",discription:"Thực hiện nghiên cứu người dùng để hiểu rõ hơn nhu cầu, thói quen và mong muốn của khách hàng mục tiêu. Từ đó, đưa ra các giải pháp phù hợp nhằm nâng cao trải nghiệm người dùng.",name:"Nguyen Van A",index:1,date:"April 12"},
    {title:"Client Call",discription:"Cuộc họp trực tuyến với khách hàng để thảo luận về yêu cầu dự án, cập nhật tiến độ và giải quyết các vấn đề phát sinh. Cần chuẩn bị tài liệu và câu hỏi trước cuộc họp.",name:"Trinh Hong M",index:null,date:"April 2"}
  ]
  return (
    <>
      <div className="container">
        <div className="component-header flex justify-between">
          <div className="div1 flex items-center">
            <p className="font-bold">To do</p>
            <p className="w-5 h-5 bg-gray-400 text-black rounded-full flex items-center justify-center text-[0.5rem] font-extrabold" >3</p>
          </div>

          <div className="div2 flex items-center">
            <p className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center text-[0.5rem] font-extrabold text-black">+</p>
            <p className="w-5 h-5 bg-gray-400 text-black text-[0.5rem] rounded-full flex items-center justify-center font-extrabold">...</p>
          </div>
        </div>
        
          {data.map((data)=><Component title={data.title} discription={data.discription} name={data.name} index={data.index} date={data.date}/>
          )}
        
      </div>
    </>
  );
}
export default Body;
