import { useEffect, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { FileUp, FileSignature, Files, Scissors, AlertCircle, X, FileText } from 'lucide-react';
import JsonLd from '../components/JsonLd';
import PageHead from '../components/PageHead';
import { graph, useSeo } from '../lib/seo';
import { useGoi } from '../ngon-ngu/dung';
import './PdfTools.css';

const API_WORD = '/api/convert/pdf-to-docx';

const PdfTools = () => {
  const { schema } = useGoi();
  const [activeTab, setActiveTab] = useState('merge');
  const [files, setFiles] = useState([]);
  const [splitFile, setSplitFile] = useState(null);
  const [pageRange, setPageRange] = useState('');
  const [convertToDocxFile, setConvertToDocxFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [coWord, setCoWord] = useState(false); // chỉ hiện mục Sang Word khi máy chủ đã có khóa dịch vụ
  const [error, setError] = useState('');

  useSeo({
    title: 'Công cụ gộp PDF, tách trang PDF',
    description: 'Gộp nhiều tệp PDF thành một, tách lấy riêng vài trang, chạy ngay trên trình duyệt, không phải cài phần mềm, dùng được cả trên điện thoại.',
    path: '/pdf-tools',
    noindex: true,
  });

  useEffect(() => {
    fetch(API_WORD)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setCoWord(Boolean(data?.sanSang)))
      .catch(() => {});
  }, []);

  const handleMergeFilesChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    e.target.value = ''; // để chọn lại đúng tệp vừa bỏ ra vẫn được
    const validFiles = selectedFiles.filter(file => file.type === 'application/pdf');
    if (validFiles.length !== selectedFiles.length) {
      setError('Vui lòng chỉ chọn các file định dạng PDF.');
    } else {
      setError('');
      setFiles(prev => [...prev, ...validFiles]);
    }
  };

  const handleSplitFileChange = (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (file && file.type === 'application/pdf') {
      setSplitFile(file);
      setError('');
    } else {
      setError('Vui lòng chọn 1 file định dạng PDF.');
    }
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  const handleConvertToDocxFileChange = (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (file && file.type === 'application/pdf') {
      setConvertToDocxFile(file);
      setError('');
    } else {
      setError('Vui lòng chọn 1 file định dạng PDF.');
    }
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setError('Vui lòng chọn ít nhất 2 file PDF để gộp.');
      return;
    }
    setIsProcessing(true);
    setError('');
    try {
      const mergedPdf = await PDFDocument.create();
      for (const file of files) {
        const fileArrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(fileArrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }
      const mergedPdfBytes = await mergedPdf.save();
      downloadBlob(mergedPdfBytes, 'TaiLieuGop_WebLuan.pdf', 'application/pdf');
    } catch (err) {
      console.error(err);
      setError('Có lỗi xảy ra trong quá trình gộp file. Đảm bảo file PDF không bị khóa mật khẩu.');
    } finally {
      setIsProcessing(false);
    }
  };

  const splitPdf = async () => {
    if (!splitFile) {
      setError('Vui lòng chọn 1 file PDF để tách.');
      return;
    }
    if (!pageRange.trim()) {
      setError('Vui lòng nhập khoảng trang cần tách (VD: 1-3, 5).');
      return;
    }
    setIsProcessing(true);
    setError('');
    try {
      const fileArrayBuffer = await splitFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileArrayBuffer);
      const totalPages = pdfDoc.getPageCount();
      const pagesToExtract = new Set();
      const parts = pageRange.split(',');
      for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.includes('-')) {
          const [start, end] = trimmed.split('-').map(Number);
          if (start > 0 && end >= start && end <= totalPages) {
            for (let i = start; i <= end; i++) pagesToExtract.add(i - 1);
          }
        } else {
          const pageNum = Number(trimmed);
          if (pageNum > 0 && pageNum <= totalPages) {
            pagesToExtract.add(pageNum - 1);
          }
        }
      }
      if (pagesToExtract.size === 0) {
        throw new Error('Định dạng trang không hợp lệ hoặc số trang vượt quá tài liệu.');
      }
      const newPdf = await PDFDocument.create();
      const sortedIndices = Array.from(pagesToExtract).sort((a, b) => a - b);
      const copiedPages = await newPdf.copyPages(pdfDoc, sortedIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));
      const newPdfBytes = await newPdf.save();
      downloadBlob(newPdfBytes, 'TaiLieuTach_WebLuan.pdf', 'application/pdf');
    } catch (err) {
      console.error(err);
      setError(`Lỗi: ${err.message || 'Không thể tách file.'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // Chuyển sang Word nhờ hàm máy chủ api/convert/pdf-to-docx.js; khóa dịch vụ chỉ nằm trên máy chủ.
  const convertToDocx = async () => {
    if (!convertToDocxFile) {
      setError('Vui lòng chọn 1 file PDF để chuyển đổi.');
      return;
    }
    if (convertToDocxFile.size > 4.4 * 1024 * 1024) {
      setError('Tệp lớn hơn 4,4 MB. Anh chị tách bớt trang ở mục Tách trang rồi thử lại.');
      return;
    }
    setIsProcessing(true);
    setError('');
    try {
      const body = new FormData();
      body.append('pdf', convertToDocxFile);
      const res = await fetch(API_WORD, { method: 'POST', body });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || 'Máy chủ chưa chuyển được tệp này.');
      downloadBlob(await res.blob(), `${convertToDocxFile.name.replace(/\.pdf$/i, '')}.docx`, res.headers.get('content-type'));
    } catch (err) {
      console.error(err);
      setError(`Lỗi: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadBlob = (bytes, filename, mimeType) => {
    const blob = new Blob([bytes], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHead
        title="Gộp tệp PDF, tách trang PDF"
        lead={coWord
          ? 'Gộp và tách tệp chạy ngay trên máy anh chị, không gửi đi đâu. Riêng mục Sang Word phải gửi tệp sang dịch vụ của Adobe để chuyển.'
          : 'Dùng ngay trên trình duyệt, không cài gì. Tệp nằm trong máy anh chị, không gửi đi đâu.'}
        crumbs={[{ label: 'Công cụ PDF' }]}
        actions={false}
      />
      <section className="section pdf-tools-page">
      <div className="container pdf-container">
        <div className="pdf-tabs">
          <button className={`pdf-tab ${activeTab === 'merge' ? 'active' : ''}`}
            onClick={() => { setActiveTab('merge'); setError(''); }}>
            <Files size={20} /> Gộp tệp
          </button>
          <button className={`pdf-tab ${activeTab === 'split' ? 'active' : ''}`}
            onClick={() => { setActiveTab('split'); setError(''); }}>
            <Scissors size={20} /> Tách trang
          </button>
          {coWord && (
            <button className={`pdf-tab ${activeTab === 'to-docx' ? 'active' : ''}`}
              onClick={() => { setActiveTab('to-docx'); setError(''); }}>
              <FileText size={20} /> Sang Word
            </button>
          )}
        </div>

        <div className="pdf-workspace">
          {error && (
            <div className="pdf-error">
              <AlertCircle size={18} /> {error}
            </div>
          )}

          {activeTab === 'merge' && (
            <div className="pdf-tab-content">
              <h2>Gộp nhiều tệp PDF thành một</h2>
              <div className="upload-zone">
                <input type="file" id="merge-upload" multiple accept=".pdf" onChange={handleMergeFilesChange} />
                <label htmlFor="merge-upload" className="upload-label">
                  <FileUp size={48} className="upload-icon" />
                  <span>Bấm vào đây để chọn các tệp PDF</span>
                  <small>Chọn được nhiều tệp một lượt. Muốn đúng thứ tự thì chọn từng tệp, tệp chọn trước nằm trước.</small>
                </label>
              </div>
              {files.length > 0 && (
                <div className="file-list">
                  <h3>Đã chọn {files.length} tệp</h3>
                  <ul>
                    {files.map((f, i) => (
                      <li key={i}>
                        <FileSignature size={16} />
                        <span className="file-name">{f.name}</span>
                        <button className="remove-btn" onClick={() => removeFile(i)} aria-label={`Bỏ tệp ${f.name}`}><X size={16} /></button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <button className="btn-action" onClick={mergePdfs} disabled={files.length < 2 || isProcessing}>
                {isProcessing ? 'Đang gộp…' : <><Files size={18} /> Gộp và tải về</>}
              </button>
            </div>
          )}

          {activeTab === 'split' && (
            <div className="pdf-tab-content">
              <h2>Lấy riêng một số trang</h2>
              <div className="upload-zone">
                <input type="file" id="split-upload" accept=".pdf" onChange={handleSplitFileChange} />
                <label htmlFor="split-upload" className="upload-label">
                  <FileUp size={48} className="upload-icon" />
                  <span>Bấm vào đây để chọn tệp PDF gốc</span>
                  <small className="file-selected-name">{splitFile ? `Đã chọn: ${splitFile.name}` : 'Chưa chọn tệp nào'}</small>
                </label>
              </div>
              {splitFile && (
                <div className="split-options">
                  <label htmlFor="trang-can-lay">Các trang cần lấy, ví dụ 1-3, 5, 8-10</label>
                  <input id="trang-can-lay" type="text" placeholder="1, 3-5, 7" value={pageRange}
                    onChange={(e) => setPageRange(e.target.value)} className="page-input" />
                </div>
              )}
              <button className="btn-action" onClick={splitPdf} disabled={!splitFile || !pageRange || isProcessing}>
                {isProcessing ? 'Đang tách…' : <><Scissors size={18} /> Tách và tải về</>}
              </button>
            </div>
          )}

          {activeTab === 'to-docx' && (
            <div className="pdf-tab-content">
              <h2>Chuyển PDF sang Word</h2>
              <p className="pdf-hint">Chuyển bằng dịch vụ của Adobe, giữ bố cục, bảng và phông chữ sát bản gốc. Bản quét (ảnh chụp) có thể ra ảnh chứ không ra chữ. Giấy tờ mật thì nên chuyển trên máy của mình.</p>
              <div className="upload-zone">
                <input type="file" id="docx-upload" accept=".pdf" onChange={handleConvertToDocxFileChange} />
                <label htmlFor="docx-upload" className="upload-label">
                  <FileUp size={48} className="upload-icon" />
                  <span>Bấm vào đây để chọn tệp PDF</span>
                  <small className="file-selected-name">{convertToDocxFile ? `Đã chọn: ${convertToDocxFile.name}` : 'Chưa chọn tệp nào'}</small>
                </label>
              </div>
              <button className="btn-action" onClick={convertToDocx} disabled={!convertToDocxFile || isProcessing}>
                {isProcessing ? 'Đang chuyển, chờ khoảng một phút…' : <><FileText size={18} /> Chuyển sang Word</>}
              </button>
            </div>
          )}
        </div>
      </div>
      </section>
      <JsonLd data={graph(schema.breadcrumbSchema([{ label: 'Công cụ PDF', to: '/pdf-tools' }]))} />
    </>
  );
};

export default PdfTools;
