(function (global) {
  function wrapText(ctx, text, maxWidth) {
    const lines = [];
    let current = "";
    for (const char of String(text)) {
      const test = current + char;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = char;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderReceiptToDataURL(payload) {
    const {
      archetype,
      dimensions,
      dateText,
      receiptNo
    } = payload;

    const width = 750;
    const padX = 56;
    const contentW = width - padX * 2;
    const innerPad = 24;

    // 预计算各段落高度
    const tempCanvas = document.createElement("canvas");
    const tctx = tempCanvas.getContext("2d");

    tctx.font = "22px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    const expLines = wrapText(tctx, archetype.expiring.desc, contentW - innerPad * 2);
    const hidLines = wrapText(tctx, archetype.hidden.desc, contentW - innerPad * 2);
    const noteLines = wrapText(tctx, archetype.note, contentW - innerPad * 2);
    const luckyLines = wrapText(tctx, "今日宜：" + archetype.lucky, contentW - innerPad * 2);

    const expBoxH = 92 + expLines.length * 34;
    const hidBoxH = 92 + hidLines.length * 34;
    const dimBoxH = 44 + dimensions.length * 52;
    const noteBoxH = 82 + noteLines.length * 34 + luckyLines.length * 30;

    const totalHeight = 360 + expBoxH + hidBoxH + dimBoxH + noteBoxH + 190;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = totalHeight;
    const ctx = canvas.getContext("2d");

    // 深夜背景衬底
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, width, totalHeight);

    const paperX = 28;
    const paperW = width - 56;
    const paperTop = 30;
    const paperBottom = totalHeight - 30;

    // 纸张主体
    ctx.fillStyle = "#fdfaf2";
    ctx.fillRect(paperX, paperTop, paperW, paperBottom - paperTop);

    // 顶部锯齿
    ctx.fillStyle = "#fdfaf2";
    const toothW = 18;
    const toothH = 12;
    for (let x = paperX; x < paperX + paperW; x += toothW) {
      ctx.beginPath();
      ctx.moveTo(x, paperTop);
      ctx.lineTo(x + toothW / 2, paperTop - toothH);
      ctx.lineTo(Math.min(x + toothW, paperX + paperW), paperTop);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x, paperBottom);
      ctx.lineTo(x + toothW / 2, paperBottom + toothH);
      ctx.lineTo(Math.min(x + toothW, paperX + paperW), paperBottom);
      ctx.closePath();
      ctx.fill();
    }

    let y = paperTop + 44;

    // 店头标题
    ctx.fillStyle = "#231f20";
    ctx.textAlign = "center";
    ctx.font = "bold 26px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("SOUL MART · 灵魂便利店", width / 2, y);

    y += 32;
    ctx.font = "19px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillStyle = "#6c665f";
    ctx.textAlign = "left";
    ctx.fillText(dateText, padX, y);
    ctx.textAlign = "right";
    ctx.fillText(receiptNo, width - padX, y);

    y += 28;
    ctx.textAlign = "center";
    ctx.fillStyle = "#b5aea2";
    ctx.font = "18px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("========================================", width / 2, y);

    // 主人格诊断
    y += 42;
    drawRoundedRect(ctx, width / 2 - 90, y - 24, 180, 32, 6);
    ctx.fillStyle = "#fde6bd";
    ctx.fill();
    ctx.fillStyle = "#7c4a03";
    ctx.font = "bold 18px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText("深夜人格诊断", width / 2, y - 2);

    y += 46;
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 38px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText(archetype.title, width / 2, y);

    y += 34;
    ctx.fillStyle = "#6c665f";
    ctx.font = "21px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText(archetype.tagline, width / 2, y);

    y += 30;
    ctx.fillStyle = "#b5aea2";
    ctx.font = "18px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("----------------------------------------", width / 2, y);

    // 临期执念卡片
    y += 22;
    drawRoundedRect(ctx, padX, y, contentW, expBoxH, 14);
    ctx.fillStyle = "#fff3f0";
    ctx.fill();
    ctx.strokeStyle = "#e58e7c";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = "left";
    ctx.fillStyle = "#c0392b";
    ctx.font = "bold 19px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText("⚠️ 临期执念 · 5折待清", padX + innerPad, y + 32);

    ctx.textAlign = "right";
    ctx.fillStyle = "#6c665f";
    ctx.font = "17px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText(archetype.expiring.code, width - padX - innerPad, y + 32);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 25px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText(`${archetype.expiring.emoji} ${archetype.expiring.name}`, padX + innerPad, y + 70);

    ctx.fillStyle = "#4a453f";
    ctx.font = "22px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    expLines.forEach((line, idx) => {
      ctx.fillText(line, padX + innerPad, y + 108 + idx * 34);
    });

    y += expBoxH + 18;

    // 隐藏神仙单品卡片
    drawRoundedRect(ctx, padX, y, contentW, hidBoxH, 14);
    ctx.fillStyle = "#eefaf8";
    ctx.fill();
    ctx.strokeStyle = "#5fb8ae";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0e7c73";
    ctx.font = "bold 19px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText("✨ 隐藏神仙单品 · 镇店宝藏", padX + innerPad, y + 32);

    ctx.textAlign = "right";
    ctx.fillStyle = "#6c665f";
    ctx.font = "17px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText(archetype.hidden.code, width - padX - innerPad, y + 32);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 25px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText(`${archetype.hidden.emoji} ${archetype.hidden.name}`, padX + innerPad, y + 70);

    ctx.fillStyle = "#4a453f";
    ctx.font = "22px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    hidLines.forEach((line, idx) => {
      ctx.fillText(line, padX + innerPad, y + 108 + idx * 34);
    });

    y += hidBoxH + 28;

    // 灵魂成分维度
    ctx.textAlign = "left";
    ctx.fillStyle = "#6c665f";
    ctx.font = "bold 18px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("灵魂成分表 · SOUL INGREDIENTS", padX, y);
    y += 28;

    dimensions.forEach((dim) => {
      ctx.fillStyle = "#36322d";
      ctx.font = "bold 20px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${dim.name}（${dim.desc}）`, padX, y);

      ctx.textAlign = "right";
      ctx.fillText(`${dim.percent}%`, width - padX, y);

      y += 12;
      drawRoundedRect(ctx, padX, y, contentW, 12, 6);
      ctx.fillStyle = "#e9e2d3";
      ctx.fill();

      const fillW = Math.max(16, (contentW * dim.percent) / 100);
      drawRoundedRect(ctx, padX, y, fillW, 12, 6);
      const grad = ctx.createLinearGradient(padX, y, padX + contentW, y);
      grad.addColorStop(0, "#e08e36");
      grad.addColorStop(1, "#2ca59d");
      ctx.fillStyle = grad;
      ctx.fill();

      y += 40;
    });

    y += 10;

    // 店长寄语
    drawRoundedRect(ctx, padX, y, contentW, noteBoxH, 12);
    ctx.fillStyle = "#f5efe2";
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "#5c4d3c";
    ctx.font = "bold 20px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    ctx.fillText("📝 店长深夜寄语", padX + innerPad, y + 34);

    ctx.fillStyle = "#3b352e";
    ctx.font = "22px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    noteLines.forEach((line, idx) => {
      ctx.fillText(line, padX + innerPad, y + 70 + idx * 34);
    });

    const luckyStartY = y + 70 + noteLines.length * 34 + 10;
    ctx.fillStyle = "#7c4a03";
    ctx.font = "bold 20px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
    luckyLines.forEach((line, idx) => {
      ctx.fillText(line, padX + innerPad, luckyStartY + idx * 30);
    });

    y += noteBoxH + 34;

    // 模拟条形码
    const bars = [4, 2, 5, 2, 1, 6, 2, 4, 2, 5, 3, 4, 2, 6, 2, 4, 2, 5, 2, 4, 2, 5, 2, 4, 2, 6, 2, 4, 2, 5, 2, 4, 2, 5, 2, 4];
    const barcodeW = 360;
    let bx = (width - barcodeW) / 2;
    ctx.fillStyle = "#231f20";
    bars.forEach((w, idx) => {
      if (idx % 2 === 0) {
        ctx.fillRect(bx, y, w * 2.2, 44);
      }
      bx += w * 2.2 + 4;
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#6c665f";
    ctx.font = "16px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("* 9900 - SOUL - MART - 24H *", width / 2, y + 66);

    return canvas.toDataURL("image/png");
  }

  global.ReceiptCanvas = {
    renderReceiptToDataURL
  };
})(window);
