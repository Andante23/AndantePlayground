
      
      
      // 데이터 렌더링 함수를 정의합니다. 
      export default function renderData(data={} ,   dataObjDiv) {
       

       return data.forEach(item => {
        dataObjDiv.innerHTML += `
            <p>Name: ${item.name}</p>
            <p>Age: ${item.age}</p>
            <p>City: ${item.city}</p>
            <hr>
          `;
        });
      }
