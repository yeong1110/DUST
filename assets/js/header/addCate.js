async function logJSONData() {
  const response = await fetch("/exec/front/Product/SubCategory");
  const jsonData = await response.json();
  let parentObj = {};

  const getData = (acc, parentArr, v) => {
    const len = parentArr.length ?? -1;
    // 중분류
    if (len === 1) {
      if (acc[parentArr[0]]["middle"] === undefined) {
        acc[parentArr[0]]["middle"] = {};
      }
      acc[parentArr[0]]["middle"][v.cate_no] = v;
      // 소분류
    } else if (len === 2) {
      if (acc[parentArr[0]]["middle"][parentArr[1]]["small"] === undefined) {
        acc[parentArr[0]]["middle"][parentArr[1]]["small"] = {};
      }
      acc[parentArr[0]]["middle"][parentArr[1]]["small"][v.cate_no] = v;
      // 상세분류
    } else if (len === 3) {
      if (
        acc[parentArr[0]]["middle"][parentArr[1]]["small"][parentArr[2]][
          "extra"
        ] === undefined
      ) {
        acc[parentArr[0]]["middle"][parentArr[1]]["small"][parentArr[2]][
          "extra"
        ] = {};
      }
      acc[parentArr[0]]["middle"][parentArr[1]]["small"][parentArr[2]]["extra"][
        v.cate_no
      ] = v;
      // 대분류
    } else {
      acc[v.cate_no] = v;
    }
    return acc;
  };

  //데이터 재가공
  const result = jsonData.reduce((acc, v) => {
    let parentArr = -1;
    if (v.parent_cate_no !== 1) {
      parentArr = [];
      if (parentObj[v.parent_cate_no]?.pid != null) {
        parentArr = parentObj[v.parent_cate_no].pid;
      }

      parentArr = [...parentArr, v.parent_cate_no];
      parentObj[v.cate_no] = {
        pid: parentArr,
      };
    }
    return getData(acc, parentArr, v);
  }, {});

  function generateCategory(data) {
    return `
	<ul>
		${Object.values(data)
      .map(
        (value) => `
				<li>
					<a href="${value.link_product_list}">${value.name}</a>
				</li>
			`
      )
      .join("")}
	</ul>
`;
  }

  // 메인 카테고리 처리
  const mainCateBox = document.querySelector(".sh12-cate");
  mainCateBox.innerHTML = generateCategory(result);
}

logJSONData();
