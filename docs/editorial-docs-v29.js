/* Build a small, standards-compliant, uncompressed OpenXML package in the browser. The downloaded file uses the exact cells shown in the lesson. */
const ed29XmlEscape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
const ed29XmlHead='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const ed29NS='http://schemas.openxmlformats.org';
const ed29CrcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function ed29Zip(files){
 const encoder=new TextEncoder(),local=[],central=[];let offset=0,centralSize=0;
 function fields(size,writer){const b=new Uint8Array(size),v=new DataView(b.buffer);writer((p,n)=>v.setUint16(p,n,true),(p,n)=>v.setUint32(p,n>>>0,true));return b}
 for(const [path,content] of Object.entries(files)){
  const name=encoder.encode(path),data=encoder.encode(content);let crc=0xffffffff;for(const n of data)crc=(crc>>>8)^ed29CrcTable[(crc^n)&255];crc=(crc^0xffffffff)>>>0;
  const header=fields(30,(u16,u32)=>{u32(0,0x04034b50);u16(4,20);u16(6,0x800);u16(12,33);u32(14,crc);u32(18,data.length);u32(22,data.length);u16(26,name.length)});
  const index=fields(46,(u16,u32)=>{u32(0,0x02014b50);u16(4,20);u16(6,20);u16(8,0x800);u16(14,33);u32(16,crc);u32(20,data.length);u32(24,data.length);u16(28,name.length);u32(42,offset)});
  local.push(header,name,data);central.push(index,name);offset+=header.length+name.length+data.length;centralSize+=index.length+name.length;
 }
 const end=fields(22,(u16,u32)=>{u32(0,0x06054b50);u16(8,central.length/2);u16(10,central.length/2);u32(12,centralSize);u32(16,offset)});
 return new Blob([...local,...central,end]);
}
function ed29Package(spec){
 const rel=(target,type)=>ed29XmlHead+'<Relationships xmlns="'+ed29NS+'/package/2006/relationships"><Relationship Id="rId1" Type="'+ed29NS+'/officeDocument/2006/relationships/'+type+'" Target="'+target+'"/></Relationships>';
 const types=parts=>ed29XmlHead+'<Types xmlns="'+ed29NS+'/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+parts.map(([part,kind])=>'<Override PartName="'+part+'" ContentType="application/vnd.openxmlformats-officedocument.'+kind+'+xml"/>').join('')+'</Types>';
 const x=ed29XmlEscape,table=[spec.cols,...spec.rows],kind=spec.template?'课堂填写模板':'原创课堂示例（含假设数据）';
 if(spec.sheet){
  const ns=ed29NS+'/spreadsheetml/2006/main',rows=[[spec.title],['版本 V0.1',kind],['责任',spec.role],['目的/范围',spec.purpose],['具体任务与操作',spec.task],[],...table,[],['验收与附件',spec.evidence]],cells=rows.map((r,i)=>'<row r="'+(i+1)+'" ht="'+(r.some(v=>String(v).length>28)?48:23)+'" customHeight="1">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"'+(i===6?' s="1"':' s="0"')+'><is><t xml:space="preserve">'+x(v)+'</t></is></c>').join('')+'</row>').join('');
  const styles=ed29XmlHead+'<styleSheet xmlns="'+ns+'"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF365778"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs></styleSheet>';
  return ed29Zip({'[Content_Types].xml':types([['/xl/workbook.xml','spreadsheetml.sheet.main'],['/xl/worksheets/sheet1.xml','spreadsheetml.worksheet'],['/xl/styles.xml','spreadsheetml.styles']]),'_rels/.rels':rel('xl/workbook.xml','officeDocument'),'xl/workbook.xml':ed29XmlHead+'<workbook xmlns="'+ns+'" xmlns:r="'+ed29NS+'/officeDocument/2006/relationships"><sheets><sheet name="课堂示例" sheetId="1" r:id="rId1"/></sheets></workbook>','xl/_rels/workbook.xml.rels':ed29XmlHead+'<Relationships xmlns="'+ed29NS+'/package/2006/relationships"><Relationship Id="rId1" Type="'+ed29NS+'/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+ed29NS+'/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>','xl/styles.xml':styles,'xl/worksheets/sheet1.xml':ed29XmlHead+'<worksheet xmlns="'+ns+'"><cols><col min="1" max="1" width="26" customWidth="1"/><col min="2" max="4" width="45" customWidth="1"/></cols><sheetData>'+cells+'</sheetData></worksheet>'});
 }
 const ns=ed29NS+'/wordprocessingml/2006/main',p=(s,bold=false,size=22)=>'<w:p><w:r><w:rPr>'+(bold?'<w:b/>':'')+'<w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+x(s)+'</w:t></w:r></w:p>',tbl='<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="6" w:color="B8C8DA"/><w:left w:val="single" w:sz="6" w:color="B8C8DA"/><w:bottom w:val="single" w:sz="6" w:color="B8C8DA"/><w:right w:val="single" w:sz="6" w:color="B8C8DA"/><w:insideH w:val="single" w:sz="4" w:color="B8C8DA"/><w:insideV w:val="single" w:sz="4" w:color="B8C8DA"/></w:tblBorders></w:tblPr>'+table.map((r,i)=>'<w:tr>'+r.map(v=>'<w:tc><w:tcPr><w:tcW w:w="2100" w:type="dxa"/>'+(i===0?'<w:shd w:fill="D8E6F4"/>':'')+'</w:tcPr>'+p(v,i===0,20)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';
 const body=p(spec.title,true,34)+p((spec.template?'课堂填写模板':'课堂示例')+' · V0.1 · 草稿 / '+spec.role)+p('目的与范围',true,26)+p(spec.purpose)+p('具体任务与操作',true,26)+p(spec.task)+tbl+p('验收与附件',true,26)+p(spec.evidence)+p(kind);
 return ed29Zip({'[Content_Types].xml':types([['/word/document.xml','wordprocessingml.document.main']]),'_rels/.rels':rel('word/document.xml','officeDocument'),'word/document.xml':ed29XmlHead+'<w:document xmlns:w="'+ns+'"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>'});
}
function ed29DownloadDoc(button){
 const spec=JSON.parse(button.dataset.ed29Doc),pack=ed29Package(spec),url=URL.createObjectURL(pack),link=document.createElement('a');link.href=url;link.download=spec.file;link.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
