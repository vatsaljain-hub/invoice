using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace InvoiceApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InvoiceController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetInvoice()
        {
            var items = new List<object>
            {
                new { name = "Widget A", price = 19.99 },
                new { name = "Widget B", price = 5.50 },
                new { name = "Service C", price = 49.99 }
            };

            return Ok(new { items });
        }
    }
}
