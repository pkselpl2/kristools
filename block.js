const kristools = [
      function addBlock(blockname, template, color, params, _class, func, skeleton = 'basic') {
      Entry.block[blockname] = {
        color: color.color,
        fontColor: color.font,
        outerLine: color.outline,
        skeleton: skeleton,
        statement: [],
        params: params.params,
        events: {},
        def: {
          params: params.define,
          type: blockname
        },
        paramsKeyMap: params.map,
        class: _class ? _class : 'default',
        func: func,
        template: template
      }
    }
    // 블록 추가하기
    for (let i in blocksJSON) {
      let block = blocksJSON[i]
      blockArray.push(block.name)
      addBlock(block.name, block.template, { color: block.color.default, outerLine: block.color.darken }, { params: block.params, define: block.def, map: block.map }, block.class, block.func, block.skeleton)
    }
    // 블록 반영
    Entry.staticBlocks.push({ category: category, blocks: blockArray })
    // 카테고리 업데이트 (ws에서만)
    if (typeof useWebGL == "undefined") {
      updateCategory(category)
      // 아이콘 적용
      $('head').append(`<style>#entryCategory${category}{background-image:url(https://raw.githack.com/thoratica/EntBlocks/master/other.svg);background-repeat:no-repeat;margin-bottom:1px;background-position-y: 10px;background-size: 20px;}.entrySelectedCategory#entryCategory${category}{background-image:url(https://raw.githack.com/thoratica/EntBlocks/master/other_selected.svg);background-color:#007bff;border-color:#006ce0;color:#fff}</style>`)
      // 카테고리 이름 적용
      $(`#entryCategory${category}`).append(text)
    }
    console.log('%cEntBlocks v2.2%c\n\nEntBlocks는 MIT License를 따릅니다.\n%c\n공식 블로그:\n%chttps://entblocks.tistory.com', 'background-color: #007bff; color: #e9ecef; padding: 0 3rem; border-radius: 1.2rem 0; font-family: sans-serif; font-size: 2.5rem;', 'font-family: sans-serif; font-size: 1.2rem;', 'font-family: sans-serif; font-size: 1.2rem;', 'font-family: sans-serif; font-size: 1.1rem; color: #007bff;')
  }
}
let blockPOST
const blocks = [
  {
    name: 'fetchBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: 'fetch',
        color: EntryStatic.colorSet.common.TEXT,
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'get',
    template: '%1 가져오기 (GET)',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      }
    ],
    def: [
      {
        type: 'text',
        params: ['https://playentry.org/api/discuss/findNotice']
      }
    ],
    map: {
      APIURL: 0
    },
    class: 'text',
    func: async (sprite, script) => {
      let res = await fetch(script.getValue('APIURL', script))
      let data = await res.json()
      return data
    },
  },
  {
    name: 'post',
    template: '%1에 %2 올리기 (POST)%3',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      {
        type: 'text',
        params: ['https://playentry.org/api/discuss']
      },
      {
        type: 'text',
        params: [`{ "images": [], "category": "free", "title": "엔트리봇", "content": "사랑스러워", "groupNotice": false }`]
      },
      null
    ],
    map: {
      APIURL: 0,
      DATA: 1
    },
    class: 'text',
    func: async (sprite, script) => {
      if (confirm(`"올리기(POST) 요청" 을 허용하시겠습니까?\n내용: ${script.getValue('DATA', script)}`)) {
        let res = await fetch(script.getValue('APIURL', script), {
          method: 'POST',
          body: script.getValue('DATA', script),
          headers: {
            'Content-Type': 'application/json'
          }
        })
        blockPOST = await res.json()
      }
      return script.callReturn()
    },
  },
  {
    name: 'postData',
    template: '올리기 응답',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [],
    def: [],
    map: {},
    class: 'text',
    func: async (sprite, script) => {
      return blockPOST
    },
  },
  {
    name: 'arrayBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '배열',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'arrayItem',
    template: '배열 %1 의 %2 번째 항목',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Block',
        accept: 'string'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`['1', '2']`]
      },
      {
        type: 'text',
        params: ['1']
      }
    ],
    map: {
      ARRAY: 0,
      ITEM: 1
    },
    class: 'text',
    func: async (sprite, script) => {
      let array = eval(script.getValue('ARRAY', script))
      let done = array[script.getValue('ITEM', script) - 1]
      return done
    },
  },
  {
    name: 'arrayLength',
    template: '배열 %1 의 항목 수',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`['1', '2']`]
      }
    ],
    map: {
      ARRAY: 0
    },
    class: 'text',
    func: async (sprite, script) => {
      let done = eval(script.getValue('ARRAY', script)).length
      return done
    },
  },
  {
    name: 'JSONBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: 'JSON',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'jsonKey',
    template: 'JSON %1 의 %2 항목',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Block',
        accept: 'string'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`{ "title": "Hello, world!" }`]
      },
      {
        type: 'text',
        params: ['title']
      }
    ],
    map: {
      JSON: 0,
      KEY: 1
    },
    class: 'text',
    func: async (sprite, script) => {
      let json = eval(script.getValue('JSON', script))
      let done = json[script.getValue('KEY', script)]
      return done
    },
  },
  {
    name: 'jsonLength',
    template: 'JSON %1 의 항목 수',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`{ "title": "Hello, world!" }`]
      }
    ],
    map: {
      JSON: 0
    },
    class: 'text',
    func: async (sprite, script) => {
      let done = Object.keys(JSON.parse(script.getValue('JSON', script))).length
      return done
    },
  },
  {
    name: 'toastBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '토스트',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'toast',
    template: '%1 제목과 %2 내용의 %3 토스트를 %4 출력하기%5',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Dropdown',
        options: [
          ['성공', 'success'],
          ['경고', 'warning'],
          ['오류', 'alert']
        ],
        fontSize: 11,
        arrowColor: '#FFD974',
        value: 'success'
      },
      {
        type: 'Dropdown',
        options: [
          ['유지되게', 'true'],
          ['잠시 뒤 사라지게', 'false']
        ],
        fontSize: 11,
        arrowColor: '#FFD974',
        value: 'true'
      },
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      {
        type: 'text',
        params: [`알림`]
      },
      {
        type: 'text',
        params: [`엔트리`]
      },
      null,
      null,
      null
    ],
    map: {
      TITLE: 0,
      CONTENT: 1,
      TYPE: 2,
      HIDE: 3
    },
    class: 'text',
    func: async (sprite, script) => {
      let hide
      if (script.getValue('HIDE', script) == 'true') {
        hide = true
      } else {
        hide = false
      }
      Entry.toast[script.getValue('TYPE', script)](script.getValue('TITLE', script), script.getValue('CONTENT', script), hide)
      return script.callReturn()
    },
  },
  {
    name: 'popupBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '팝업',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'popup',
    template: '%1 제목과 %2 내용의 %3 테마 팝업 출력하기%4',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Dropdown',
        options: [
          ['기본', 'default'],
          ['둥근', 'round'],
          ['샌즈', 'sans'],
          ['디스코드', 'discord'],
        ],
        fontSize: 11,
        arrowColor: '#FFD974',
        value: 'sans'
      },
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      {
        type: 'text',
        params: [`알림`]
      },
      {
        type: 'text',
        params: [`엔트리`]
      },
      null,
      null
    ],
    map: {
      TITLE: 0,
      CONTENT: 1,
      THEME: 2
    },
    class: 'text',
    func: async (sprite, script) => {
      let theme
      if (script.getValue('THEME', script) == 'default') {
        theme = '<style>.Confirm-cssmodule-cancelButton-2bdHa{display: none !important;}</style>'
      } else if (script.getValue('THEME', script) == 'round') {
        theme = '<style>.Confirm-cssmodule-button-31i1a:not(.Confirm-cssmodule-cancelButton-2bdHa){background-color: #5096f5 !important;border-radius: 9999px !important;border: 0 !important;-webkit-box-shadow: 10px 10px 120px -18px rgba(80,150,245,0.54);-moz-box-shadow: 10px 10px 120px -18px rgba(80,150,245,0.54);box-shadow: 10px 10px 120px -18px rgba(80,150,245,0.54);}.Confirm-cssmodule-cancelButton-2bdHa{display: none !important;}.Confirm-cssmodule-confirm-FbkMi{border-radius: 2rem !important;background-size: 10rem;background-repeat: no-repeat;background-position: bottom left;background-color: white;}.Confirm-cssmodule-title-35Vpd{border-radius: 2rem 2rem 0 0 !important;background-color: #5096f5 !important;}.ModalView-cssmodule-modalView-25KwR .undefined{border-radius: 2rem !important;}.button.entryLmsClose{display: none !important;}.Confirm-cssmodule-confirm-FbkMi{min-height: 0 !important;}</style>'
      } else if (script.getValue('THEME', script) == 'sans') {
        theme = '<style>.Confirm-cssmodule-button-31i1a:not(.Confirm-cssmodule-cancelButton-2bdHa){background-color: #5096f5 !important;border-radius: 9999px !important;border: 0 !important;}.Confirm-cssmodule-cancelButton-2bdHa{display: none !important;}.Confirm-cssmodule-confirm-FbkMi{border-radius: 2rem !important;background-image: url(https://ww.namu.la/s/c80fdba0c6ddeb12406e44c16cb11af88a33a04e67b9a7a171a5112db448c41d505c52a9c7e01ddad827d0dabde3d1d1fd8608ff85e5a7bd771725283678b05f152596490383ef7e35908725a98cd327ade49b0cdec63e01e6fa9964be3b72c6);background-size: 7rem;background-repeat: no-repeat;background-position: bottom left;background-color: black;}.Confirm-cssmodule-title-35Vpd{border-radius: 2rem 2rem 0 0 !important;background-color: #2e2e2e !important;}.ModalView-cssmodule-modalView-25KwR .undefined{border-radius: 2rem !important;color: white !important;}.button.entryLmsClose{display: none !important;}</style>'
      } else if (script.getValue('THEME', script) == 'discord') {
        theme = '<style>.Confirm-cssmodule-button-31i1a:not(.Confirm-cssmodule-cancelButton-2bdHa){background-color: #7289da !important;border-radius: 5px !important;border: 0 !important;width: calc(402px - 40px) !important;}.Confirm-cssmodule-cancelButton-2bdHa{display: none !important;}.Confirm-cssmodule-confirm-FbkMi{border-radius: 5px !important;background-size: 10rem;background-repeat: no-repeat;background-position: bottom left;background-color: rgb(54, 57, 63);}.Confirm-cssmodule-title-35Vpd{border-radius: 5px 5px 0 0 !important;background-color: rgb(54, 57, 63) !important;font-size: 1rem !important;text-align: center !important;}.ModalView-cssmodule-modalView-25KwR .undefined{border-radius: 5px !important;color: white !important;}.button.entryLmsClose{display: none !important;}.entryLmsText{margin-top: 1rem !important;}.Confirm-cssmodule-content-NqT8W{margin-top: 1rem !important;marrgin-bottom: 1rem !important;}</style>'
      }
      entrylms.confirm({
        outerHTML: `${theme}\n${script.getValue('CONTENT', script)}`,
      }, script.getValue('TITLE', script), {
        positiveButtonText: '확인'
      })
      return script.callReturn()
    },
  },
  {
    name: 'consoleBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '콘솔',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'console',
    template: '%1 내용을 브라우저 콘솔에 %2 하기%3',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Dropdown',
        options: [
          ['log', 'log'],
          ['warn', 'warn'],
          ['error', 'error'],
          ['info', 'info']
        ],
        fontSize: 11,
        arrowColor: '#FFD974',
        value: 'log'
      },
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      {
        type: 'text',
        params: [`엔트리`]
      },
      null,
      null
    ],
    map: {
      CONTENT: 0,
      TYPE: 1
    },
    class: 'text',
    func: async (sprite, script) => {
      console[script.getValue('TYPE', script)](script.getValue('CONTENT', script))
      return script.callReturn()
    },
  },
  {
    name: 'consoleClear',
    template: '브라우저 콘솔 모두 지우기%1',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      null
    ],
    map: {},
    class: 'text',
    func: async (sprite, script) => {
      console.clear()
      return script.callReturn()
    },
  },
  {
    name: 'entryConsole',
    template: '%1 내용을 엔트리 콘솔에 출력하기%2',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'string'
      },
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      {
        type: 'text',
        params: [`엔트리`]
      },
      null
    ],
    map: {
      CONTENT: 0
    },
    class: 'text',
    func: async (sprite, script) => {
      Entry.console.print(script.getValue('CONTENT', script))
      return script.callReturn()
    },
  },
  {
    name: 'entryConsoleClear',
    template: '엔트리 콘솔 모두 지우기%1',
    skeleton: 'basic',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Indicator',
        img: '',
        size: 11,
      }
    ],
    def: [
      null
    ],
    map: {},
    class: 'text',
    func: async (sprite, script) => {
      Entry.console.clear()
      return script.callReturn()
    },
  },
  {
    name: 'judgeBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '판단',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'boostMode',
    template: '부스트 모드가 켜져 있는가?',
    skeleton: 'basic_boolean_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [],
    def: [],
    map: {},
    class: 'text',
    func: async (sprite, script) => {
      (typeof useWebGL == 'undefined') ? false : useWebGL == true ? true : false
    },
  },
  {
    name: 'JSUndefined',
    template: 'JS 변수 %1의 값이 정의되지 않았는가?',
    skeleton: 'basic_boolean_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
      type: 'Block',
      accept: 'String'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`thoratica`]
      },
    ],
    map: {
      VARNAME: 0
    },
    class: 'text',
    func: async (sprite, script) => {
      eval(`typeof ${script.getValue('VARNAME', script)}`)
    },
  },
  {
    name: 'entryUndefined',
    template: '엔트리 변수 %1의 값이 정의되지 않았는가?',
    skeleton: 'basic_boolean_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [
      {
        type: 'Block',
        accept: 'String'
      }
    ],
    def: [
      {
        type: 'text',
        params: [`thoratica`]
      },
    ],
    map: {
      VARNAME: 0
    },
    class: 'text',
    func: async (sprite, script) => {
        (typeof Entry.variableContainer.getVariableByName(script.getValue('VARNAME', script)) == 'undefined') ? true : false
    },
  },
  {
    name: 'calcBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '계산',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
  {
    name: 'getBrowser',
    template: '브라우저 이름',
    skeleton: 'basic_string_field',
    color: {
      default: '#007bff',
      darken: '#006ce0'
    },
    params: [],
    def: [],
    map: {},
    class: 'text',
    func: async (sprite, script) => {
      return Entry.userAgent
    },
  },
  {
    name: 'varBlocks',
    template: '%1',
    skeleton: 'basic_text',
    color: {
      default: EntryStatic.colorSet.common.TRANSPARENT,
      darken: EntryStatic.colorSet.common.TRANSPARENT
    },
    params: [
      {
        type: 'Text',
        text: '너무 길어서 EntBlock 2.2는 생략',
        color: EntryStatic.colorSet.common.TEXT,
        class: 'bold',
        align: 'center'
      }
    ],
    def: [],
    map: {},
    class: 'text'
  },
addBlock('fetch', '%1 가져오기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: 'text',
params: ['https://playentry.org/api/discuss/findNotice']
}
],
map: {
APIURL: 0
}
}, 'text', async (sprite, script) => {
let res = await fetch(script.getValue('APIURL', script))
let data = await res.json()
return data
}, 'basic_string_field')
////////////////////

////////////////////
addBlock('array_number', '배열 %1 의 %2 번째 항목', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: 'text',
params: [`['1', '2']`]
},
{
type: 'text',
params: ['1']
}
],
map: {
ARRAY: 0,
NUM: 1
}
}, 'text', (sprite, script) => {
let array = eval(script.getValue('ARRAY', script))
let done = array[script.getValue('NUM', script) - 1]
return done
}, 'basic_string_field');
////////////////////

////////////////////
addBlock('json_length', 'JSON %1 의 항목 수', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: 'text',
params: [`{ 'title': 'Hello, world!' }`]
},
{
type: 'text',
params: ['title']
}
],
map: {
JSON: 0
}
}, 'text', (sprite, script) => {
let done = Object.keys(JSON.parse(script.getValue('JSON', script))).length
return done
}, 'basic_string_field')
////////////////////

////////////////////
addBlock('json_key', 'JSON %1 의 %2 항목', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: 'text',
params: [`{ 'title': 'Hello, world!' }`]
},
{
type: 'text',
params: ['title']
}
],
map: {
JSON: 0,
KEY: 1
}
}, 'text', (sprite, script) => {
let array = eval(script.getValue('JSON', script))
let done = array[script.getValue('KEY', script)]
return done
}, 'basic_string_field')
////////////////////

////////////////////
addBlock('array_length', '배열 %1 의 항목 수', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: 'text',
params: [`['1', '2']`]
}
],
map: {
ARRAY: 0
}
}, 'text', (sprite, script) => {
let done = eval(script.getValue('ARRAY', script)).length
return done
}, 'basic_string_field')
////////////////////

////////////////////
addBlock('toast', '%1 제목과 %2 내용의 %3 경고를 %4 출력하기%5', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Dropdown',
options: [
['성공 했을때 뜨는 일종의경고', 'success'],
['잘못된 블럭을 섰을때 나오는경고', 'warning'],
['오류가 발생했을때 나오는경고', 'alert']
],
fontSize: 11,
arrowColor: '#FFD974',
value: 'success'
},
{
type: 'Dropdown',
options: [
['사라지지않게', 'true'],
['잠시 뒤 사라지게', 'false']
],
fontSize: 11,
arrowColor: '#FFD974',
value: 'true'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`스폐셜`]
},
{
type: 'text',
params: [`블럭`]
},
null,
null,
null
],
map: {
TITLE: 0,
CONTENT: 1,
TYPE: 2,
HIDE: 3
}
}, 'text', (sprite, script) => {
let hide
if (script.getValue('HIDE', script) == 'true') {
hide = true
} else {
hide = false
}
eval(`Entry.toast.${script.getValue('TYPE', script)}('${script.getValue('TITLE', script)}', '${script.getValue('CONTENT', script)}', ${hide})`)
return script.callReturn()
})
////////////////////

////////////////////
addBlock('console', '%1 내용을 이컴퓨터(브라우저) 콘솔에 %2 하기%3', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Dropdown',
options: [
['log', 'log'],
['warn', 'warn'],
['error', 'error'],
['info', 'info']
],
fontSize: 11,
arrowColor: '#FFD974',
value: 'log'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`엔트리`]
},
null,
null
],
map: {
CONTENT: 0,
TYPE: 1
}
}, 'text', (sprite, script) => {
eval(`console.${script.getValue('TYPE', script)}('${script.getValue('CONTENT', script)}')`)
return script.callReturn()
}),console.log("스페셜블럭 로딩이 반정도 완료되었습니다."),alert("스페셜블럭 로딩이 반정도 완료되었습니다.");
////////////////////

////////////////////
addBlock('console_clear', '이컴퓨터(브라우저) 콘솔 모두 지우기%1', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
null
],
map: {}
}, 'text', (sprite, script) => {
console.clear()
return script.callReturn()
})
////////////////////

////////////////////
addBlock('entry_console', '%1 내용을 엔트리 콘솔에 출력하기%2', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`엔트리`]
},
null
],
map: {
CONTENT: 0
}
}, 'text', (sprite, script) => {
Entry.console.print(script.getValue('CONTENT', script))
return script.callReturn()
})
////////////////////

////////////////////
addBlock('entry_console_clear', '엔트리 콘솔 모두 지우기%1', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
null
],
map: {}
}, 'text', (sprite, script) => {
Entry.console.clear()
return script.callReturn()
})
////////////////////

////////////////////
addBlock('get_browser', '컴퓨터이름 (브라우저이름)', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [],
def: [],
map: {}
}, 'text', (sprite, script) => {
return Entry.userAgent
}, 'basic_string_field')
////////////////////

////////////////////
addBlock('change_var', '%1 값을 %2 으로 변경%3', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`user.username`]
},
{
type: 'text',
params: ['entry']
},
null
],
map: {
VARNAME: 0,
VALUE: 1
}
}, 'text', (sprite, script) => {
eval(`${script.getValue('VARNAME', script)} = '${script.getValue('VALUE', script)}'`)
return script.callReturn()
});
////////////////////

////////////////////
addBlock('entry_console_clear', '스폐셜블럭들을 만들사람은 john0817이고, 기타 블록 제작자는 또라띠까입니다.%1', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
null
],
map: {}
}, 'text', (sprite, script) => {
Entry.console.clear()
return script.callReturn()
})
////////////////////

////////////////////
addBlock('post_commu', '%1 제목과 %2 내용의 글을 엔트리이야기에 올리기%3', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`엔트리 추천 도서 지금 바로 보기!`]
},
{
type: 'text',
params: [`1. https://coupa.ng/bJU3Ar - 초딩 코딩 엔트리 무작정 따라하기, 2. https://coupa.ng/bJU3QK - 엔트리 스타터! 본 글은 스페셜블록으로 작성되었으며, 개발자 kimseeun0917이 파트너스 활동으로 일정액의 수익을 얻을 수 있습니다.`]
},
null
],
map: {
TITLE: 0,
CONTENT: 1
}
}, 'text', (sprite, script) => {m2 = confirm("이 작품이 엔트리 이야기에 글을 올릴려고 합니다. 허락하시나요? (허락한 이상 본인에게 책임이 있습니다)");
if(m2) {
fetch('https://playentry.org/api/discuss/', {
method: 'POST',
body: `{ "images": [], "category": "free", "title": "${script.getValue('TITLE', script)}", "content": "${script.getValue('CONTENT', script)}", "groupNotice": false }`,
headers: {
'Content-Type': 'application/json'
}
})}
else{alert("작업이 취소되었습니다.")}
return script.callReturn()
}) ////////////0.5(onlythis)//

////////////////////
addBlock('post_qna', '%1 제목과 %2 내용의 글을 묻고답하기에 올리기%3', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`[스페셜블록을 사용한 질문입니다]`]
},
{
type: 'text',
params: [`이 게시물은 스페셜블록으로 등록 된 글입니다. 코드 입력하세요! $.get('https://raw.githack.com/entry0917/Specialblock/master/block.js')`]
},
null
],
map: {
TITLE: 0,
CONTENT: 1
}
}, 'text', (sprite, script) => {m1 = confirm("이 작품이 묻고답하기에 글을 올릴려고 합니다. 허락하시나요? (허락한 이상 본인에게 책임이 있습니다)");
if(m3) {
fetch('https://playentry.org/api/discuss/', {
method: 'POST',
body: `{ "images": [], "category": "qna", "title": "${script.getValue('TITLE', script)}", "content": "${script.getValue('CONTENT', script)}", "groupNotice": false }`,
headers: {
'Content-Type': 'application/json'
}
})}
else {
alert("작업이 취소 되었습니다.")}
return script.callReturn()
}) /////////////0.3//


////////////////////
addBlock('entry_console_writing', '%1 를 엔트리 콘솔에 입력하기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['예시로, 제비,라이브 엔트리를 자동설치합니다']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => {
const value = script.getValue('VALUE', script);
if (confirm("이 작품이 자바스크립트 코드를 실행합니다.\n허용하시겠습니까?\n\n코드 내용: "+value) == true) {
eval(value)
} else {
alert("작업이 취소되었습니다.")
}
})
////////////////0.5////

////////////////////
addBlock('finish', '오류 발생시켜서 정지시키기%1', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
null
],
map: {}
}, 'text', (sprite, script) => {
finish()
return script.callReturn()
})
///////////////0.5///

////////////////////
addBlock('likeList', '이 작품 좋아요 목록%3', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`user.username`]
},
{
type: 'text',
params: ['entry']
},
null
],
map: {
VARNAME: 0,
VALUE: 1
}
}, 'text', async (sprite, script) => {
let res = await fetch(`https://playentry.org/api/project/likes/${Entry.projectId}?noCache=1587602931964&rows=99999999&targetSubject=project&targetType=individual`)
let data = await res.json()
return data
}, 'basic_string_field'); ///////////0.5
////////////////
addBlock('boost_mode', '부스트모드가 켜져있는가? ', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
],
def: [],
map: {}
}, 'text', (sprite, script) => {
if (useWebGL == true) {
return true;
} else {
return false;
}
}, 'basic_boolean_field') ////////////0.5
////////////////
addBlock('mouse', '마우스 우클릭을 했는가? ', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
],
def: [],
map: {}
}, 'text', (sprite, script) => {
$("html").on("mousedown",function(e){
var E=e.originalEvent
if(E.button){
return true;
}else{
return false;
}
})
}, 'basic_boolean_field') ///////////////////////////////////////////////0.6!!!//////////////////
addBlock('didScroll', '스크롤을 하였는가? ', {
}, {
params: [
],
def: [],
map: {},
class: 'scroll'
}, 'text', (sprite, script) => {
var didScroll;
$(window).scroll(function(event){
didScroll = true;
});
setInterval(function() {
if (didScroll) {
hasScrolled();
didScroll = false;
}
}, 250);
function hasScrolled() {
return true;
}
}, 'basic_boolean_field')

//////////////////////////////////////////////////////////////////
addBlock('scrollHandle', '스크롤 방향(위,아래)', {
}, {
params: [],
def: [],
map: {},
class: 'day'
}, 'text', (sprite, script) => {
if (window.addEventListener)
window.addEventListener('DOMMouseScroll', wheel, false);
window.onmousewheel = document.onmousewheel = wheel;

function handle(delta) {
var s = delta + ": ";
if (delta < 0) {
return('아래');
}
else {
return('위');
}
}


function wheel(event){
var delta = 0;
if (!event) event = window.event;
if (event.wheelDelta) {
delta = event.wheelDelta/120;
if (window.opera) delta = -delta;
} else if (event.detail) delta = -event.detail/3;
if (delta) handle(delta);
}

}, 'basic_string_field');
///////////////////////////////
//////////////////////////////
addBlock('alert', '%1제목의 alert(경고창) 띄우기 ', {
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
size: 11,
}
],
def: [
{
type: "text",
params: ['스페셜블럭~']
},
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => {
const value = script.getValue('VALUE', script);
alert(value);
})
///////////////////////////////////////////////////////////////////////// ////////////////////////////////////////////

addBlock('stop_button(click)_start', '%1정지하기 버튼을 클릭했을 때%2', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Indicator',
img: 'block_icon/start_icon_play.svg',
size: 14,
position: {
x: 0,
y: -2,
},
},
{
type: 'Indicator',
size: 11,
}
],
def: [null, null],
class: 'when_stop_button_click'
}, 'text', (sprite, script) => {
Entry.events_.stop.push(function(){
});
}, 'basic_event')

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
addBlock('open_win', '%1창 열기(기타블럭참고안한블럭)', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['https://playentry.org/ws#!/']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => { const value = script.getValue('VALUE', script);
if (confirm("이 작품이 이창을열려고합니다..\n허용하시겠습니까?\n\n코드 내용: "+value) == true) {
open(value)
} else {
alert("작업이 취소되었습니다.")
}
})
////////////////////
addBlock('pc', '컴퓨터 인가? ', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
],
def: [],
map: {}
}, 'text', (sprite, script) => {
var filter = "win16|win32|win64|mac|macintel";
if ( navigator.platform ) {
if ( filter.indexOf( navigator.platform.toLowerCase() ) < 0 ) {
return false;
} else {
return true;
}
} }, 'basic_boolean_field') //////////////////////////////////////////////////////////////////////
addBlock('PromptConfirm', '%1제목의 %2 띄우기 ', {
color: EntryStatic.colorSet.block.default.EX,
outerLine: EntryStatic.colorSet.block.darken.EX
}, {
params: [
{
type: "Block",
accept: "string"
},
{
type: "Dropdown",
options: [
['confirm(선택창)', '1'],
['prompt(입력창)', '2']
],
fontSize: 11,
value: 'confirm(선택창)'
},
],
def: [
{
type: 'text',
params: [`스페셜블럭`]
},
null
],
_class: 'box_',
map: {
LEFTHAND: 0,
RIGHTHAND: 1
},
}, 'text', (sprite, script) => {
const leftValue = script.getValue('LEFTHAND', script);
const rightValue = script.getField('RIGHTHAND', script);

if (rightValue == '1') {
let choose = confirm(leftValue);
return choose;
} else if (rightValue == '2') {
let enter = prompt(leftValue);
return enter;
}
}) ////////////////0.5////

////////////////////
addBlock('user.username', '사용자이름 값을%1으로 바꾸기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['john0817']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => { const value = script.getValue('VALUE', script);
user.username=value
return script.callReturn()
}) ////////////////0.5////

////////////////////
addBlock('change(X)', 'X좌표를%1으로 바꾸기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['10']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => { const value = script.getValue('VALUE', script);
X:value;
return script.callReturn()
}) ////////////////에이션블럭을 참고 안한 블럭입니다////

////////////////////
addBlock('mypage', '%1유저의 마이페이지를 열기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['john0817']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => { const value = script.getValue('VALUE', script);
open(value)
return script.callReturn()
}) ////////////////////

////////////////////
addBlock('change', '변수%1을(를)%2로바꾸기', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
},
{
type: 'Block',
accept: 'string'
},
{
type: 'Indicator',
img: 'block_icon/hardware_icon.svg',
size: 11,
}
],
def: [
{
type: 'text',
params: [`변수 이름을 입력해주세요(없는 변수입력시오류남)`]
},
{
type: 'text',
params: [`바꾸고 싶은 변수 내용을 입력해주세요`]
},
null
],
map: {
TITLE: 0,
CONTENT: 1
}
}, 'text', (sprite, script) => {
Entry.variableContainer.getVariableByName(sprite).value_=script
return script.callReturn()
})
////////////////////
//////////////
addBlock('asdf', '%1내용의 prompt창을 띄우고 창에 입력한 값', {
color: EntryStatic.colorSet.block.default.HARDWAR,
outerLine: EntryStatic.colorSet.block.darken.HARDWAR
}, {
params: [
{
type: 'Block',
accept: 'string'
}
],
def: [
{
type: "text",
params: ['john0817']
}
],
_class: 'box_',
map: {
VALUE: 0
},
}, 'text', (sprite, script) => { const value = script.getValue('VALUE', script);
return prompt(value)
}, 'basic_string_field');
    Entry.block[blockname] = {

        color: color.color,

        outerLine: color.outerline,

        fontColor: color.fontColor,

        skeleton: skeleton,

        statement: [],

        params: params.params,

        events: {},

        def: {

            params: params.def,

            type: blockname

        },

        paramsKeyMap: params.map,

        class: _class ? _class : 'default',

        func: func,

        template: template

    }

}


const newtext = (blockname, template, color, params, _class, func, skeleton = 'basic') => {

    Entry.block[blockname] = {

        color: color.color,

        outerLine: color.outerline,

        fontColor: color.fontColor,

        skeleton: skeleton,

        statement: [],

        params: params.params,

        events: {},

        def: {

            params: params.def,

            type: blockname

        },

        paramsKeyMap: params.map,

        class: _class ? _class : 'default',

        func: func,

        template: template

    }

}


addBlock('stop', '작품 %1시키기%2', {

    color: EntryStatic.colorSet.block.default.START,

    outerLine: EntryStatic.colorSet.block.darken.START

}, {

    params: [

        {

            type: 'Dropdown',

            options: [

                ['정지', '0'],

                ['일시 정지', '1']

            ],

            fontSize: 11,

            arrowcolor: EntryStatic.colorSet.block.default.START,

            value: '0'

        },

        {

            type: 'Indicator',

            img: 'block_icon/start_icon.svg',

            size: 11,

        }

    ],

    def: [],

    map: {

        V1: 0,

    },

}, 'text', async (sprite, script) => {

    const V0 = script.getNumberField("V1", script);

    if (V0 == 0) {

        Entry.engine.toggleStop()

    }

    if (V0 == 1) {

        Entry.engine.togglePause()

    }

    return script.callReturn();


})


addBlock('pause_for_seconds', '%1초간 작품 일시정지시키기%2', {

    color: EntryStatic.colorSet.block.default.START,

    outerLine: EntryStatic.colorSet.block.darken.START

}, {

    params: [

        {

            type: 'Block',

            accept: 'string'

        },

        {

            type: 'Indicator',

            img: 'block_icon/start_icon.svg',

            size: 11,

        }

    ],

    def: [

        {

            type: 'number',

            params: ['2']

        }

    ],

    map: {

        DURATION: 0

    },

}, 'text', async (sprite, script) => {

    const duration = script.getValue('DURATION', script);


    Entry.engine.togglePause();


    await new Promise(resolve => setTimeout(resolve, duration * 1000));


    Entry.engine.togglePause();


    return script.callReturn();

});


addBlock('reset', '페이지 새로고침하기 %1', {

    color: EntryStatic.colorSet.block.default.START,

    outerLine: EntryStatic.colorSet.block.darken.START

}, {

    params: [

        {

            type: 'Indicator',

            img: 'block_icon/start_icon.svg',

            size: 11,

        }

    ],

    def: [],

    map: {},

}, 'text', (sprite, script) => {

    const value = script.getValue('VALUE', script);

    location.reload();

})


addBlock('alert', '%1제목의 alert(경고창) 띄우기%2', {

    color: '#a4c5daff',

    outerline: '#728997',

}, {

    params: [

        {

            type: 'Block',

            accept: 'string'

        },

        {

            type: 'Indicator',

            img: 'block_icon/hardware_icon.svg',

            size: 11,

        }

    ],

    def: [

        {

            type: "text",

            params: ['엔트리']

        },

    ],

    class: 'box',

    map: {

        VALUE: 0

    },

}, 'text', (sprite, script) => {

    const value = script.getValue('VALUE', script);

    alert(value);

})


addBlock('window', '%1제목의 %2 띄우기    ', {

    color: '#a4c5daff',

    outerline: '#728997',

}, {

    params: [

        {

            type: 'Block',

            accept: 'string'

        },

        {

            type: 'Dropdown',

            options: [

                ['confirm(선택창)', 'confirm'],

                ['prompt(입력창)', 'prompt']

            ],

            fontSize: 11,

            arrowcolor: '#a4c5daff',

            value: 'confirm'

        },

    ],

    def: [

        {

            type: "text",

            params: ['엔트리']

        },

    ],

    _class: 'box_',

    map: {

        LEFTHAND: 0,

        RIGHTHAND: 1

    },

}, 'text', (sprite, script) => {

    const title = script.getValue('LEFTHAND', script)

    const windowType = script.getField('RIGHTHAND', script)


    if (windowType === 'confirm') {

        return confirm(title) ? 'TRUE' : 'FALSE'

    } else if (windowType === 'prompt') {

        const userInput = prompt(title);

        return userInput ?? 'undefined';

    }

}, 'basic_string_field');


addBlock('boostmode', '부스트모드가 켜져있는가?', {


    color: '#8222ff',

    outerline: '#670bdd',

}, {

    params: [],

    def: [],

    map: {},

}, 'text', async (sprite, script) => {

    (typeof useWebGL == 'undefined') ? false : useWebGL == true ? true : false;


}, 'basic_boolean_field')


addBlock('includes text', '%1에 문자가 포함되어 있는가?', {

    color: '#4562f5',

    outerline: '#1b3ad8',

}, {

    params: [

        {

            type: 'Block',

            accept: 'string'

        },

    ],

    def: [

        {

            type: "text",

            params: ['엔트리']

        },

    ],

    map: {},

}, 'text', async (sprite, script) => {

    const inputText = script.getValue('text', script);

    const hasNonDigit = /[^0-9]/.test(inputText);

    return hasNonDigit

}, 'basic_boolean_field');



addBlock('today_weekday', '오늘 요일', {

    color: EntryStatic.colorSet.block.default.CALC,

    outerLine: EntryStatic.colorSet.block.darken.CALC

}, {

    params: [],

    def: [],

    map: {},

}, 'text', async (sprite, script) => {

    const days = ['일', '월', '화', '수', '목', '금', '토'];

    const today = new Date();

    const dayIndex = today.getDay();

    return days[dayIndex];

}, 'basic_string_field');
/* 색상 */
const KRIS_COLOR = {
  default: '#7CDB9C',
  darken: '#5FBF84',
};

/* iframe 생성 */
function getKrisIframe() {
  let iframe = document.getElementById('kris_iframe');
  if (!iframe) {
    iframe = document.createElement('iframe');
    iframe.id = 'kris_iframe';
    iframe.style.position = 'fixed';
    iframe.style.left = '0';
    iframe.style.top = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    iframe.style.zIndex = '9999';
    iframe.style.display = 'none';
    iframe.allow = 'fullscreen';
    document.body.appendChild(iframe);
  }
  return iframe;
}

/* 블록 정의 */
const krisBlocks = [

  /* iframe 보이기 */
  {
    name: 'kris_iframe_show',
    template: 'iframe %1 보이기',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [{ type: 'Block', accept: 'string' }],
    def: [{ type: 'text', params: ['https://playentry.org'] }],
    paramsKeyMap: { URL: 0 },
    class: 'text',
    func: (sprite, script) => {
      const iframe = getKrisIframe();
      iframe.src = script.getValue('URL', script);
      iframe.style.display = 'block';
      return;
    },
  },

  /* iframe 숨기기 */
  {
    name: 'kris_iframe_hide',
    template: 'iframe 숨기기',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [],
    def: [],
    paramsKeyMap: {},
    class: 'text',
    func: () => {
      const iframe = document.getElementById('kris_iframe');
      if (iframe) iframe.style.display = 'none';
      return;
    },
  },

  /* iframe 투명도 */
  {
    name: 'kris_iframe_opacity',
    template: 'iframe 투명도 %1 %',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [{ type: 'Block', accept: 'number' }],
    def: [{ type: 'number', params: [100] }],
    paramsKeyMap: { OP: 0 },
    class: 'text',
    func: (sprite, script) => {
      getKrisIframe().style.opacity =
        script.getValue('OP', script) / 100;
      return;
    },
  },

  /* iframe 클릭 차단 */
  {
    name: 'kris_iframe_block_click',
    template: 'iframe 클릭 차단',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [],
    def: [],
    paramsKeyMap: {},
    class: 'text',
    func: () => {
      getKrisIframe().style.pointerEvents = 'none';
      return;
    },
  },

  /* iframe 클릭 통과 */
  {
    name: 'kris_iframe_allow_click',
    template: 'iframe 클릭 통과',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [],
    def: [],
    paramsKeyMap: {},
    class: 'text',
    func: () => {
      getKrisIframe().style.pointerEvents = 'auto';
      return;
    },
  },

  /* (엔트리) 웹사이트 열기 */
  {
    name: 'kris_open_website',
    template: ' 웹사이트 %1 열기',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [{ type: 'Block', accept: 'string' }],
    def: [{ type: 'text', params: ['https://playentry.org'] }],
    paramsKeyMap: { URL: 0 },
    class: 'text',
    func: (sprite, script) => {
      window.open(script.getValue('URL', script), '_blank');
      return;
    },
  },

  /* 작품 정지 */
  {
    name: 'kris_project_stop',
    template: '작품 정지하기',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [],
    def: [],
    paramsKeyMap: {},
    class: 'text',
    func: () => {
      if (Entry.engine) Entry.engine.toggleStop();
      return;
    },
  },

  /* 작품 시작 */
  {
    name: 'kris_project_start',
    template: '작품 시작하기',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [],
    def: [],
    paramsKeyMap: {},
    class: 'text',
    func: () => {
      if (Entry.engine) Entry.engine.toggleRun();
      return;
    },
  },

  /* 엔트리 alert */
  {
    name: 'kris_alert',
    template: ' %1 알림',
    skeleton: 'basic',
    color: KRIS_COLOR.default,
    outerLine: KRIS_COLOR.darken,
    params: [{ type: 'Block', accept: 'string' }],
    def: [{ type: 'text', params: ['안녕하세요'] }],
    paramsKeyMap: { MSG: 0 },
    class: 'text',
    func: (sprite, script) => {
      alert(script.getValue('MSG', script));
      return;
    },
  },

  /* 크레딧 */
  {
    name: 'kris_credit',
    template: '%1',
    color: EntryStatic.colorSet.common.TRANSPARENT,
    skeleton: 'basic_text',
    params: [{
      type: 'Text',
      text: '이 블록은 GPT와 크리스가 만들었습니다',
      color: EntryStatic.colorSet.common.TEXT,
      align: 'center',
    }],
    def: [],
    paramsKeyMap: {},
    class: 'text',
  },
    {
      name: 'firsttext', // 이름 지정
      template: '%1', // 표시할 내용
      skeleton: 'basic_text', // 형식(기본 텍스트)
      color: { // 색깔
        default: EntryStatic.colorSet.common.TRANSPARENT, // 투명
        darken: EntryStatic.colorSet.common.TRANSPARENT // 투명
      },
      params: [ // %n의 형식 지정
        { // %1의 형식 정의
          type: 'Text', // 텍스트 형식
          text: '강력크블록도 생략', // 표시 내용
          color: EntryStatic.colorSet.common.TEXT, // 검은색
          align: 'center'
        }
      ],
      def: [],
      map: {},
      class: 'text'
    },
/* LibraryCreator */
window.LibraryCreator = {
  start(blocks, category, name, icon) {
    if (!window.Entry || !Entry.block) {
      new MutationObserver((_, observer) => {
        if (window.Entry && Entry.block) {
          this.start(blocks, category, name, icon);
          observer.disconnect();
        }
      }).observe(document, { subtree: true, childList: true });

      return;
    }

    if (EntryStatic.getAllBlocks().some(block => category == block.category)) return;
    Lang.Blocks[category.toUpperCase()] = name;

    EntryStatic.getAllBlocks = (getAllBlocks => () => [
      ...getAllBlocks(),
      {
        category,
        blocks: blocks.map(v => v.name),
      },
    ])(EntryStatic.getAllBlocks);

    Entry.playground?.blockMenu?._categoryData.push({
      category,
      blocks: [],
    });

    Entry.playground?.blockMenu?._generateCategoryView(Entry.playground.blockMenu._categoryData);
    Entry.playground?.blockMenu?._generateCategoryCode(category);

    Entry.moduleManager?.loadBlocks({
      categoryName: category,
      blockSchemas: blocks.map(block => ({
        blockName: block.name,
        block: Object.assign(block, {
          def: {
            params: block.def,
            type: block.name,
          },
        }),
        isBlockShowBlockMenu: true,
      })),
    });

    Entry.playground?.blockMenu?.setMenu();

    $('head').append(`
      <style>
      #entryCategory${category}{
        background-image:url(${icon});
        background-repeat:no-repeat;
        background-size:20px;
        background-position-y:8px;
      }
      </style>
    `);

    console.log(`[KrisBlock] ${name} 로드 완료`);
  },
};

/* 실행 */
LibraryCreator.start(
  krisBlocks,
  'KRIS',
  '크리스블록',
  'https://raw.githubusercontent.com/pkselpl2/krisblocks/ef37224a6ad7032098f43d0350e0a5d4f2dea9fe/krislogo.svg.svg'
);

console.log('✅ 크리스블록 0.2 적용 완료');
