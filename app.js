(function () {
  var table = document.querySelector('table.lt-table');
  var sel = document.getElementById('programme');
  if (!table || !sel) return;
  var rows = [];
  var trs = table.querySelectorAll('tbody tr');
  for (var i = 0; i < trs.length; i++) {
    var cells = trs[i].querySelectorAll('td');
    if (cells.length < 3) continue;
    var name = cells[0].textContent.trim();
    var band = (cells[1].textContent.match(/[0-9]+(?:\.[0-9]+)?/g) || []).map(Number);
    var typical = parseFloat((cells[2].textContent.match(/[0-9]+(?:\.[0-9]+)?/) || [0])[0]);
    if (band.length >= 2 && typical > 0) rows.push({ name: name, low: band[0], high: band[1], typical: typical });
  }
  if (!rows.length) return;
  sel.innerHTML = '';
  rows.forEach(function (r, i) {
    var o = document.createElement('option');
    o.value = String(i);
    o.textContent = r.name;
    sel.appendChild(o);
  });
  var money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  var money2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var num = new Intl.NumberFormat('en-US');
  var out = document.getElementById('out');
  var ids = ['low', 'typ', 'high', 'lowc', 'typc', 'highc', 'fill', 'mark', 'scale', 'verdict', 'why', 'real', 'realnote'];
  var el = {};
  ids.forEach(function (k) { el[k] = document.getElementById(k); });
  function val(id, dflt) {
    var v = parseFloat(document.getElementById(id).value);
    if (!isFinite(v)) return dflt;
    return v;
  }
  function render() {
    var r = rows[Number(sel.value) || 0];
    var miles = val('miles', 100000);
    if (miles <= 0) miles = 100000;
    var low = r.low, typ = r.typical, high = r.high;
    var scale = Math.max(4, Math.ceil(high * 1.15));
    el.low.textContent = money.format(miles * low / 100);
    el.typ.textContent = money.format(miles * typ / 100);
    el.high.textContent = money.format(miles * high / 100);
    el.lowc.textContent = low.toFixed(2) + ' cents per mile';
    el.typc.textContent = typ.toFixed(2) + ' cents per mile';
    el.highc.textContent = high.toFixed(2) + ' cents per mile';
    el.fill.style.width = Math.min(100, high / scale * 100).toFixed(1) + '%';
    el.mark.style.left = Math.min(100, typ / scale * 100).toFixed(1) + '%';
    el.scale.textContent = scale + ' cents per mile';
    var price = val('price', 0);
    var verdict, why;
    if (miles < 25000) {
      verdict = 'A small balance: earn, do not buy on spec.';
      why = 'This balance is too small for most of the awards you would actually want. Keep it alive with one qualifying activity and top it up only once you have priced a specific seat.';
    } else if (price > 0) {
      if (price < low) {
        verdict = 'Buy only the shortfall on a priced award.';
        why = 'At ' + price.toFixed(2) + ' cents you are below even the weak end of this range. A sale price alone is not a reason to hold a balance; buy only the miles an award you have already found needs.';
      } else if (price < typ) {
        verdict = 'Buy only with a priced award in mind.';
        why = 'At ' + price.toFixed(2) + ' cents the price sits between the low and typical values. It works if you have found an award above ' + price.toFixed(2) + ' cents per mile, and loses if you have not.';
      } else {
        verdict = 'Do not buy at this price.';
        why = 'At ' + price.toFixed(2) + ' cents you are paying at or above the typical ' + typ.toFixed(2) + ' cent return. Earn the miles instead, or wait for a sale below ' + low.toFixed(2) + ' cents.';
      }
    } else if (typ <= 1.25) {
      verdict = 'Redeem selectively.';
      why = 'The typical return is ' + typ.toFixed(2) + ' cents. Spend this currency on expensive short-notice tickets or saver seats that beat that number; a large balance does not by itself mean a good award exists.';
    } else {
      verdict = 'Price one award before you move.';
      why = 'The typical return is ' + typ.toFixed(2) + ' cents, but that is a screen, not a quote. Whether ' + num.format(miles) + ' miles is enough depends on the seat you can actually book, so price one below before deciding to buy, transfer or redeem.';
    }
    el.verdict.textContent = verdict;
    el.why.textContent = why;
    var fare = val('fare', 0);
    var need = val('awardmiles', 0);
    var fees = val('fees', 0);
    if (fare > 0 && need > 0) {
      if (fees >= fare) {
        el.real.textContent = 'Check your numbers';
        el.realnote.textContent = 'Taxes and surcharges of ' + money2.format(fees) + ' are not below the ' + money2.format(fare) + ' cash fare, so there is no positive amount to divide by miles. Check the fare and fee fields.';
      } else {
        var net = (fare - fees) / need * 100;
        el.real.textContent = net.toFixed(2) + ' cents per mile';
        if (net > typ) {
          el.realnote.textContent = 'After ' + money2.format(fees) + ' in fees, this award beats the ' + typ.toFixed(2) + ' cent typical. Typical values are economy-led, so a business award above them is not automatically good value. Book it if the date and seat work.';
        } else {
          el.realnote.textContent = 'After ' + money2.format(fees) + ' in fees, this award is below the ' + typ.toFixed(2) + ' cent typical. Check another date, another carrier or a cash fare first.';
        }
      }
    } else {
      el.real.textContent = '—';
      el.realnote.textContent = 'Enter the cash fare, the miles an award actually costs and the taxes and surcharges to run the formula on that booking.';
    }
    out.classList.add('on');
  }
  ['programme', 'miles', 'price', 'fare', 'awardmiles', 'fees'].forEach(function (id) {
    var node = document.getElementById(id);
    node.addEventListener('input', render);
    node.addEventListener('change', render);
  });
  render();
})();
